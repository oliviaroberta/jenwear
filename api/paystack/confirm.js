import { createOrderFromPaystack, findOrderByReference } from "../airtable.js";
import { BRAND } from "../config.js";

/**
 * Confirms a Paystack payment with Paystack itself and saves the order to Airtable once.
 * Used by the checkout page (verify.js, right after paying) and by Paystack's webhook (webhook.js, which
 * still records the order when the customer closes the tab before getting back to the site).
 *
 * A payment only counts as paid when Paystack says it succeeded, in GHS, for a reference this site
 * created, and for exactly the amount this site asked for when checkout started (metadata.expectedTotal,
 * set by initialize.js). A successful payment that fails the amount checks is saved "On hold" for the
 * owner to check, and the customer is told to get in touch.
 */
export async function confirmPaystackPayment(reference, secretKey) {
  const response = await fetch(
    `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
    { headers: { Authorization: `Bearer ${secretKey}` } },
  );
  const result = await response.json();

  if (!response.ok || !result?.status || !result?.data) {
    return {
      status: response.status || 400,
      body: { message: result?.message || "Unable to verify Paystack transaction." },
    };
  }

  const data = result.data;
  // Paystack can return metadata as a JSON string; the rest of the code expects an object.
  if (typeof data.metadata === "string") {
    try {
      data.metadata = JSON.parse(data.metadata);
    } catch {
      data.metadata = {};
    }
  }
  const metadata = data.metadata && typeof data.metadata === "object" ? data.metadata : {};

  const transaction = {
    id: data.id,
    paidAt: data.paid_at ?? data.paidAt ?? null,
    channel: data.channel ?? null,
  };

  if (data.status !== "success") {
    return {
      status: 200,
      body: { paid: false, reference: data.reference, status: data.status, transaction },
    };
  }

  // Why a successful payment does not match this site's order, or "" when it matches.
  const expectedTotal = Number(metadata.expectedTotal);
  const problem =
    typeof data.reference !== "string" || !data.reference.startsWith(BRAND.paymentReferencePrefix)
      ? "the payment reference was not created by this website"
      : data.currency !== BRAND.currency
        ? `paid in ${data.currency || "an unknown currency"}, expected ${BRAND.currency}`
        : !Number.isInteger(expectedTotal) || expectedTotal <= 0
          ? "the payment has no order total from this website"
          : data.amount !== expectedTotal
            ? `paid ${BRAND.currency} ${(Number(data.amount) / 100).toFixed(2)}, order total ${BRAND.currency} ${(expectedTotal / 100).toFixed(2)}`
            : "";

  if (problem) {
    console.error("[paystack/confirm] payment does not match its order", { reference: data.reference, problem });
  }

  try {
    const existingOrder = await findOrderByReference(data.reference);
    const savedOrder = existingOrder ?? (await createOrderFromPaystack(result, problem || null));

    if (problem) {
      return {
        status: 200,
        body: {
          paid: false,
          needsReview: true,
          reference: data.reference,
          status: data.status,
          message: `We received your payment but couldn't match it to your order. Please contact us with reference ${data.reference} and we'll sort it out.`,
          transaction,
        },
      };
    }

    return {
      status: 200,
      body: {
        paid: true,
        reference: data.reference,
        status: data.status,
        orderSaved: true,
        duplicate: Boolean(existingOrder),
        airtableRecordId: savedOrder?.id ?? null,
        transaction,
      },
    };
  } catch (airtableError) {
    console.error("[paystack/confirm] Airtable sync failed", {
      reference: data.reference,
      message: airtableError instanceof Error ? airtableError.message : "unknown",
    });
    return {
      status: 200,
      body: {
        paid: !problem,
        orderSaved: false,
        reference: data.reference,
        status: data.status,
        message:
          airtableError instanceof Error
            ? `Payment was verified, but Airtable sync failed. ${airtableError.message}`
            : "Payment was verified, but Airtable sync failed.",
        transaction,
      },
    };
  }
}
