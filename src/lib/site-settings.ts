import { businessConfig } from "@/business";

export type OpeningHoursEntry = {
  day: string;
  hours: string;
};

function trimToValue(value?: string | null) {
  const nextValue = value?.trim();
  return nextValue ? nextValue : "";
}

export function getDefaultPhoneNumbers() {
  return businessConfig.phone
    .split("/")
    .map((phone) => phone.trim())
    .filter(Boolean);
}

export function normalizePhoneNumber(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}

export function normalizeWhatsAppNumber(phone?: string | null) {
  // A TODO placeholder is not a number. Returning "" lets callers hide WhatsApp until it is set.
  const candidate = phone?.trim() ? phone : businessConfig.whatsapp;
  if (!candidate || candidate.includes("TODO")) {
    return "";
  }

  const digits = candidate.replace(/D/g, "");
  if (!digits) {
    return "";
  }

  const countryCode = businessConfig.countryCode;

  if (digits.startsWith(countryCode)) {
    return digits;
  }

  if (digits.startsWith("0")) {
    return `${countryCode}${digits.slice(1)}`;
  }

  return digits;
}

function normalizeHandle(value?: string | null) {
  const nextValue = trimToValue(value);
  if (!nextValue) return "";

  const withoutProtocol = nextValue.replace(/^https?:\/\//i, "");
  const withoutDomain = withoutProtocol
    .replace(/^www\./i, "")
    .replace(/^instagram\.com\//i, "")
    .replace(/^tiktok\.com\//i, "")
    .replace(/^snapchat\.com\/add\//i, "")
    .replace(/^@/i, "");

  return withoutDomain.replace(/^@/i, "").replace(/^\/+|\/+$/g, "");
}

export function buildInstagramUrl(handle?: string | null) {
  const normalized = normalizeHandle(handle);
  return normalized
    ? `https://instagram.com/${normalized}`
    : businessConfig.socialLinks.instagram;
}

/** Snapchat profile link from a username such as @jenwear. Empty when no username is set. */
export function buildSnapchatUrl(handle?: string | null) {
  const normalized = normalizeHandle(handle);
  return normalized ? `https://www.snapchat.com/add/${normalized}` : "";
}

export function buildTikTokUrl(handle?: string | null) {
  const normalized = normalizeHandle(handle);
  if (!normalized) {
    return businessConfig.socialLinks.tiktok;
  }

  return normalized.startsWith("@")
    ? `https://tiktok.com/${normalized}`
    : `https://tiktok.com/@${normalized}`;
}

export function buildWhatsAppUrl(number: string, message: string) {
  return `https://wa.me/${normalizeWhatsAppNumber(number)}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(email: string) {
  return `mailto:${email}`;
}

export function buildTelUrl(phone: string) {
  return `tel:${normalizePhoneNumber(phone)}`;
}

export function getOpeningHoursText(entries?: OpeningHoursEntry[] | null) {
  const normalizedEntries = (entries || []).filter(
    (entry) => trimToValue(entry.day) && trimToValue(entry.hours),
  );
  if (normalizedEntries.length === 0) {
    return businessConfig.openingHours || "";
  }

  return normalizedEntries
    .map((entry) => `${entry.day} - ${entry.hours}`)
    .join(" · ");
}

export function mergePhoneNumbers(
  values?: Array<{ value?: string | null }> | null,
) {
  const nextNumbers = (values || [])
    .map((item) => trimToValue(item.value))
    .filter(Boolean);

  return nextNumbers.length > 0 ? nextNumbers : getDefaultPhoneNumbers();
}
