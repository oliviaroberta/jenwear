import { readEnv } from "../config.js";
import { confirmPaystackPayment } from "./confirm.js";

/**
 * Called by the checkout page right after the Paystack pop-up closes. The real checks (amount,
 * currency, reference) and saving the order live in confirm.js, shared with the webhook.
 */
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
    return await confirmPaystackPayment(reference, secretKey);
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
