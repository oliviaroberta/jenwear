import { BRAND, requireEnv } from "./config.js";

function getRequiredEnv(name) {
  return requireEnv(name);
}

function escapeFormulaString(value) {
  return value.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function buildAirtableUrl(baseId, tableName, query) {
  const path = `https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(tableName)}`;
  return query ? `${path}?${query.toString()}` : path;
}

function getAirtableConfig() {
  return {
    token: getRequiredEnv("AIRTABLE_ACCESS_TOKEN"),
    baseId: getRequiredEnv("AIRTABLE_BASE_ID"),
    tableName: getRequiredEnv("AIRTABLE_TABLE_NAME"),
  };
}

function getAirtableEnquiriesConfig() {
  return {
    token: getRequiredEnv("AIRTABLE_ACCESS_TOKEN"),
    baseId: getRequiredEnv("AIRTABLE_BASE_ID"),
    tableName: getRequiredEnv("AIRTABLE_ENQUIRIES_TABLE_NAME"),
  };
}

async function airtableRequest(url, token, init = {}) {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(
      result?.error?.message || result?.message || "Airtable request failed.",
    );
  }

  return result;
}

function buildOrderId(reference) {
  return `${BRAND.orderIdPrefix}-${reference.replace(/[^A-Za-z0-9]/g, "").toUpperCase()}`;
}

function buildEnquiryId() {
  const timestamp = Date.now();
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `ENQ-${timestamp}-${random}`;
}

function formatDeliveryAddress(metadata) {
  const address =
    typeof metadata.address === "string" ? metadata.address.trim() : "";
  const city = typeof metadata.city === "string" ? metadata.city.trim() : "";
  const deliveryAddress =
    typeof metadata.deliveryAddress === "string"
      ? metadata.deliveryAddress.trim()
      : "";

  if (deliveryAddress) return deliveryAddress;
  return [address, city].filter(Boolean).join(", ");
}

function formatItems(items) {
  if (!Array.isArray(items) || items.length === 0) return "";

  return items
    .map((item) => {
      const name = typeof item?.name === "string" ? item.name : "Item";
      const size = typeof item?.size === "string" && item.size.trim() ? ` – ${item.size.trim()}` : "";
      const shade = typeof item?.shade === "string" && item.shade.trim() ? ` – ${item.shade.trim()}` : "";
      const quantity = Number(item?.quantity) || 1;
      const amount = Number(item?.amount);
      const amountText = Number.isFinite(amount) ? ` - ${BRAND.currency} ${(amount / 100).toFixed(2)}` : "";
      return `${name}${size}${shade} × ${quantity}${amountText}`;
    })
    .join("\n");
}

export async function findOrderByReference(reference) {
  const config = getAirtableConfig();
  const query = new URLSearchParams({
    maxRecords: "1",
    filterByFormula: `{Paystack Reference}='${escapeFormulaString(reference)}'`,
  });

  const result = await airtableRequest(
    buildAirtableUrl(config.baseId, config.tableName, query),
    config.token,
  );

  return result.records?.[0] ?? null;
}

/**
 * Saves a paid Paystack transaction as an order. `review` marks payments whose amount did not match
 * the order (see api/paystack/confirm.js): they are saved "On hold" so the owner checks them first.
 */
export async function createOrderFromPaystack(result, review = null) {
  const config = getAirtableConfig();
  const data = result?.data ?? {};
  const metadata = data.metadata ?? {};
  const customer = data.customer ?? {};
  const items = Array.isArray(metadata.items) ? metadata.items : [];

  const customerName =
    (typeof metadata.customerName === "string"
      ? metadata.customerName.trim()
      : "") ||
    [customer.first_name, customer.last_name].filter(Boolean).join(" ").trim();

  const fields = {
    "Order ID": buildOrderId(data.reference),
    "Customer Name": customerName,
    Email: customer.email || "",
    Phone:
      (typeof metadata.phone === "string" ? metadata.phone.trim() : "") ||
      (typeof customer.phone === "string" ? customer.phone.trim() : ""),
    "Delivery Address": formatDeliveryAddress(metadata),
    Items: [
      formatItems(items),
      Number(metadata.deliveryFee) > 0 ? `Delivery - ${BRAND.currency} ${(Number(metadata.deliveryFee) / 100).toFixed(2)}` : "",
    ].filter(Boolean).join("\n"),
    Total: typeof data.amount === "number" ? data.amount / 100 : 0,
    "Paystack Reference": data.reference,
    "Payment Status": review ? "Check amount" : "Paid",
    "Order Status": review ? "On hold" : "New",
    "Customer Notes": [
      review ? `PAYMENT CHECK NEEDED: ${review}` : "",
      typeof metadata.notes === "string" ? metadata.notes.trim() : "",
    ].filter(Boolean).join("\n"),
  };

  const resultPayload = await airtableRequest(
    buildAirtableUrl(config.baseId, config.tableName),
    config.token,
    {
      method: "POST",
      body: JSON.stringify({
        records: [{ fields }],
        typecast: true,
      }),
    },
  );

  return resultPayload.records?.[0] ?? null;
}

export async function createEnquiryRecord(enquiry) {
  const config = getAirtableEnquiriesConfig();

  const fields = {
    "Enquiry ID": buildEnquiryId(),
    "Full Name": enquiry.fullName,
    "Phone Number": enquiry.phone,
    "Email Address": enquiry.email,
    Message: enquiry.message,
    Status: "New",
    Source: "Website",
    "Created At": new Date().toISOString(),
  };

  const resultPayload = await airtableRequest(
    buildAirtableUrl(config.baseId, config.tableName),
    config.token,
    {
      method: "POST",
      body: JSON.stringify({
        records: [{ fields }],
        typecast: true,
      }),
    },
  );

  return resultPayload.records?.[0] ?? null;
}
