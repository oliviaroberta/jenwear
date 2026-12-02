import { createOrderFromPaystack, findOrderByReference } from "../airtable.js";
import { readEnv } from "../config.js";

export async function handleVerifyTransaction(req) {
  if (req.method !== "POST") {
    return { status: 405, body: { message: "Method not allowed." } };
  }

  const secretKey = readEnv("PAYSTACK_SECRET_KEY");
  if (!secretKey) {
    return {
      status: 500,
      body: { message: "PAYSTACK_SECRET_KEY is not configured." },
    };
  }

  const reference =
    typeof req.body?.reference === "string" ? req.body.reference.trim() : "";
  if (!reference) {
    return {
      status: 400,
      body: { message: "Transaction reference is required." },
    };
  }

  try {
    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${secretKey}`,
        },
      },
    );

    const result = await response.json();

    if (!response.ok || !result?.status || !result?.data) {
      return {
        status: response.status || 400,
        body: {
          message: result?.message || "Unable to verify Paystack transaction.",
        },
      };
    }

    const paid = result.data.status === "success";

    if (paid) {
      try {
        const existingOrder = await findOrderByReference(result.data.reference);

        if (existingOrder) {
          return {
            status: 200,
            body: {
              paid: true,
              reference: result.data.reference,
              status: result.data.status,
              orderSaved: true,
              duplicate: true,
              airtableRecordId: existingOrder.id,
              transaction: {
                id: result.data.id,
                paidAt: result.data.paid_at ?? result.data.paidAt ?? null,
                channel: result.data.channel ?? null,
              },
            },
          };
        }

        const createdOrder = await createOrderFromPaystack(result);

        return {
          status: 200,
          body: {
            paid: true,
            reference: result.data.reference,
            status: result.data.status,
            orderSaved: true,
            duplicate: false,
            airtableRecordId: createdOrder?.id ?? null,
            transaction: {
              id: result.data.id,
              paidAt: result.data.paid_at ?? result.data.paidAt ?? null,
              channel: result.data.channel ?? null,
            },
          },
        };
      } catch (airtableError) {
        return {
          status: 500,
          body: {
            paid: true,
            reference: result.data.reference,
            status: result.data.status,
            message:
              airtableError instanceof Error
                ? `Payment was verified, but Airtable sync failed. ${airtableError.message}`
                : "Payment was verified, but Airtable sync failed.",
            transaction: {
              id: result.data.id,
              paidAt: result.data.paid_at ?? result.data.paidAt ?? null,
              channel: result.data.channel ?? null,
            },
          },
        };
      }
    }

    return {
      status: 200,
      body: {
        paid,
        reference: result.data.reference,
        status: result.data.status,
        transaction: {
          id: result.data.id,
          paidAt: result.data.paid_at ?? result.data.paidAt ?? null,
          channel: result.data.channel ?? null,
        },
      },
    };
  } catch (error) {
    return {
      status: 500,
      body: {
        message:
          error instanceof Error
            ? `Unable to verify Paystack transaction right now. ${error.message}`
            : "Unable to verify Paystack transaction right now.",
      },
    };
  }
}

export default async function handler(req, res) {
  const result = await handleVerifyTransaction(req);
  return res.status(result.status).json(result.body);
}
