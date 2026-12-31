import { readEnv } from "../config.js";
import { confirmPaystackPayment } from "./confirm.js";

/**
 * Paystack webhook: Paystack calls this for every payment, even when the customer closes the tab
 * before getting back to the site, so no paid order is lost.
 *
 * Set it up once in the Paystack dashboard: Settings > API Keys & Webhooks > Webhook URL =
 *   https://<site address>/api/paystack/webhook   (test and live mode each have their own field)
 *
 * Every call is checked with Paystack's signature (HMAC SHA-512 of the raw body with the secret key),
 * and the payment is then re-checked with Paystack's API before anything is saved (confirm.js).
 */

/** Gives the customer's own page (verify.js) a head start, so the order isn't saved twice. */
const HEAD_START_MS = 8000;

async function hmacSha512Hex(secret, message) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** Compares two strings in constant time, so the signature can't be guessed piece by piece. */
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index++) difference |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return difference === 0;
}

export async function handlePaystackWebhook(req) {
  if (req.method !== "POST") {
    return { status: 405, body: { message: "Method not allowed." } };
  }

  const secretKey = readEnv("PAYSTACK_SECRET_KEY");
  if (!secretKey) {
    return { status: 500, body: { message: "PAYSTACK_SECRET_KEY is not configured." } };
  }

  const rawBody = typeof req.rawBody === "string" ? req.rawBody : "";
  const signature = (req.headers?.["x-paystack-signature"] || "").toLowerCase();
  const expected = await hmacSha512Hex(secretKey, rawBody);
  if (!rawBody || !safeEqual(signature, expected)) {
    return { status: 401, body: { message: "Invalid signature." } };
  }

  const event = req.body?.event;
  const reference = typeof req.body?.data?.reference === "string" ? req.body.data.reference : "";

  // Only successful charges create orders; other events are acknowledged and ignored.
  if (event !== "charge.success" || !reference) {
    return { status: 200, body: { received: true } };
  }

  await new Promise((resolve) => setTimeout(resolve, HEAD_START_MS));

  try {
    const result = await confirmPaystackPayment(reference, secretKey);
    return { status: 200, body: { received: true, paid: Boolean(result.body?.paid) } };
  } catch (error) {
    console.error("[paystack/webhook] could not confirm payment", {
      reference,
      message: error instanceof Error ? error.message : "unknown",
    });
    // A non-200 answer makes Paystack try again later.
    return { status: 500, body: { message: "Could not confirm payment yet." } };
  }
}
