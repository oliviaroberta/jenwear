import { createEnquiryRecord } from "./airtable.js";

const MAX_NAME_LENGTH = 100;
const MAX_PHONE_LENGTH = 30;
const MAX_EMAIL_LENGTH = 254;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9().\-\s]{7,30}$/;
const TAG_PATTERN = /<[^>]+>/;
const CUSTOMER_SAFE_FAILURE =
  "We couldn’t send your enquiry right now. Please try again or contact us on WhatsApp.";
const ALLOWED_KEYS = new Set([
  "fullName",
  "phone",
  "email",
  "message",
  "website",
  "startedAt",
]);

function sanitizeString(value) {
  return typeof value === "string" ? value.trim() : "";
}

function hasEnoughDigits(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7;
}

function hasHtml(value) {
  return TAG_PATTERN.test(value);
}

function validateEnquiryInput(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Invalid request body." };
  }

  const keys = Object.keys(body);
  if (keys.some((key) => !ALLOWED_KEYS.has(key))) {
    return { error: "Invalid request body." };
  }

  const fullName = sanitizeString(body.fullName);
  const phone = sanitizeString(body.phone);
  const email = sanitizeString(body.email).toLowerCase();
  const message = sanitizeString(body.message);
  const honeypot = sanitizeString(body.website);
  const startedAtRaw = sanitizeString(body.startedAt);

  if (!fullName || !phone || !email || !message) {
    return { error: "All fields are required." };
  }

  if (fullName.length > MAX_NAME_LENGTH) {
    return { error: "Full name is too long." };
  }

  if (phone.length > MAX_PHONE_LENGTH) {
    return { error: "Phone number is too long." };
  }

  if (email.length > MAX_EMAIL_LENGTH) {
    return { error: "Email address is too long." };
  }

  if (
    message.length < MIN_MESSAGE_LENGTH ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return { error: "Message length is invalid." };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  if (!PHONE_PATTERN.test(phone) || !hasEnoughDigits(phone)) {
    return { error: "Please enter a valid phone number." };
  }

  if (
    hasHtml(fullName) ||
    hasHtml(phone) ||
    hasHtml(email) ||
    hasHtml(message)
  ) {
    return { error: "Invalid enquiry content." };
  }

  if (startedAtRaw) {
    const startedAt = Number(startedAtRaw);
    if (!Number.isFinite(startedAt) || Date.now() - startedAt < 0) {
      return { error: "Invalid submission timing." };
    }
  }

  return {
    value: {
      fullName,
      phone,
      email,
      message,
      honeypot,
    },
  };
}

function acceptedSpamResponse() {
  return {
    status: 200,
    body: {
      success: true,
      message: "Your enquiry has been sent successfully.",
    },
  };
}

export async function handleEnquirySubmission(req) {
  if (req.method !== "POST") {
    return { status: 405, body: { message: "Method not allowed." } };
  }

  const validation = validateEnquiryInput(req.body);
  if (validation.error) {
    return {
      status: 400,
      body: {
        message: validation.error,
      },
    };
  }

  const enquiry = validation.value;

  if (enquiry.honeypot) {
    return acceptedSpamResponse();
  }

  try {
    await createEnquiryRecord({
      fullName: enquiry.fullName,
      phone: enquiry.phone,
      email: enquiry.email,
      message: enquiry.message,
    });

    return {
      status: 200,
      body: {
        success: true,
        message: "Your enquiry has been sent successfully.",
      },
    };
  } catch (error) {
    console.error("[enquiries] airtable request failed", {
      name: error instanceof Error ? error.name : "UnknownError",
      message: error instanceof Error ? error.message : "Unknown error",
    });

    return {
      status: 500,
      body: {
        message: CUSTOMER_SAFE_FAILURE,
      },
    };
  }
}

export default async function handler(req, res) {
  const result = await handleEnquirySubmission(req);
  return res.status(result.status).json(result.body);
}
