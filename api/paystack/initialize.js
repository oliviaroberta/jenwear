import { BRAND, getSanityConfig, readEnv } from "../config.js";
import { checkoutProductFields } from "../sanity/queries.js";
import { shadeLabel } from "../shades.js";

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 99;

function sanitizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function buildSanityQueryUrl(query, params = {}) {
  const queryParams = new URLSearchParams({
    query,
    returnQuery: "false",
  });

  for (const [key, value] of Object.entries(params)) {
    queryParams.set(`$${key}`, JSON.stringify(value));
  }

  const { projectId, dataset, apiVersion } = getSanityConfig();
  return `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?${queryParams.toString()}`;
}

function isValidPrice(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function resolveEffectivePriceCedis(product) {
  if (!isValidPrice(product.price)) {
    return null;
  }

  if (
    product.onSale === true &&
    isValidPrice(product.salePrice) &&
    product.salePrice < product.price
  ) {
    return product.salePrice;
  }

  return product.price;
}

function toPesewas(amountCedis) {
  return Math.round(amountCedis * 100);
}

function normalizeCartItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Your cart is empty. Please add products before checking out.");
  }

  // Same product in two sizes or two shades is two lines. Key by product ID plus size and shade.
  const linesByKey = new Map();

  for (const item of items) {
    const id = typeof item?.id === "string" ? item.id.trim() : "";
    const size = typeof item?.size === "string" ? item.size.trim() : "";
    const shade = typeof item?.shade === "string" ? item.shade.trim() : "";
    const quantity = Number(item?.quantity);

    if (!id) {
      throw new Error("One or more cart items could not be identified. Please refresh and try again.");
    }

    if (!Number.isInteger(quantity) || quantity < MIN_QUANTITY || quantity > MAX_QUANTITY) {
      throw new Error("One or more cart quantities are invalid. Please review your cart and try again.");
    }

    const key = [id, size && `size:${size}`, shade && `shade:${shade}`].filter(Boolean).join("::");
    const existing = linesByKey.get(key);
    linesByKey.set(key, {
      id,
      ...(size ? { size } : {}),
      ...(shade ? { shade } : {}),
      quantity: Math.min(MAX_QUANTITY, (existing?.quantity || 0) + quantity),
    });
  }

  return Array.from(linesByKey.values());
}

async function fetchPublishedProductsByIds(ids) {
  const query = `
    *[
      _type == "product" &&
      !(_id in path("drafts.**")) &&
      _id in $ids
    ]{
      ${checkoutProductFields}
    }
  `;

  const response = await fetch(buildSanityQueryUrl(query, { ids }), {
    headers: {
      Accept: "application/json",
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result?.error?.description ||
        result?.message ||
        "Sanity product lookup failed.",
    );
  }

  return Array.isArray(result?.result) ? result.result : [];
}

function buildVerifiedItems(requestedItems, products) {
  const productsById = new Map(products.map((product) => [product._id, product]));

  return requestedItems.map((item) => {
    const product = productsById.get(item.id);
    if (!product) {
      throw new Error("One or more products are unavailable right now. Please refresh your cart and try again.");
    }

    const productName = product.name || "A selected product";

    if (product.inStock !== true) {
      throw new Error(`"${productName}" is currently out of stock.`);
    }

    // Sizes come only from Sanity. A product with sizes needs an in-stock size to be chosen.
    const sizes = Array.isArray(product.sizes) ? product.sizes : [];
    let size;
    if (sizes.length > 0) {
      if (!item.size) {
        throw new Error(`Please choose a size for "${productName}" before checking out.`);
      }
      const chosen = sizes.find((entry) => entry?.size === item.size);
      if (!chosen || chosen.inStock !== true) {
        throw new Error(`Size ${item.size} of "${productName}" is no longer available. Please choose another size.`);
      }
      size = chosen.size;
    }

    // Shades come only from Sanity. A product with shades needs an in-stock shade to be chosen.
    const shades = Array.isArray(product.shades) ? product.shades : [];
    let shade;
    if (shades.length > 0) {
      if (!item.shade) {
        throw new Error(`Please choose a shade for "${productName}" before checking out.`);
      }
      const chosenShade = shades.find((entry) => shadeLabel(entry) === item.shade);
      if (!chosenShade || chosenShade.inStock !== true) {
        throw new Error(`Shade ${item.shade} of "${productName}" is no longer available. Please choose another shade.`);
      }
      shade = shadeLabel(chosenShade);
    }

    const effectivePriceCedis = resolveEffectivePriceCedis(product);
    if (effectivePriceCedis === null) {
      throw new Error(`"${productName}" has an invalid price and cannot be checked out right now.`);
    }

    const amount = toPesewas(effectivePriceCedis);
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new Error(`"${productName}" has an invalid payable amount.`);
    }

    return {
      id: product._id,
      name: typeof product.name === "string" && product.name.trim() ? product.name.trim() : "Product",
      ...(size ? { size } : {}),
      ...(shade ? { shade } : {}),
      quantity: item.quantity,
      amount,
    };
  });
}

/**
 * Delivery fee from Sanity (Site settings > Checkout > Delivery fee, in cedis), in pesewas.
 * Missing, invalid or unreachable means free delivery, so a Sanity hiccup never blocks checkout.
 */
async function calculateDeliveryFeePesewas() {
  try {
    const query = `*[_type == "siteSettings" && !(_id in path("drafts.**"))][0].deliveryFee`;
    const response = await fetch(buildSanityQueryUrl(query), { headers: { Accept: "application/json" } });
    if (!response.ok) return 0;
    const result = await response.json();
    const fee = result?.result;
    return typeof fee === "number" && Number.isFinite(fee) && fee > 0 && fee <= 5000 ? toPesewas(fee) : 0;
  } catch {
    return 0;
  }
}

export async function handleInitializeTransaction(req) {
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

  // The callback URL is pinned to the configured site address, never to request headers.
  const siteUrl = readEnv("SITE_URL")?.replace(/\/+$/, "");
  if (!siteUrl) {
    return { status: 500, body: { message: "SITE_URL is not configured." } };
  }

  const { customer, items } = req.body ?? {};

  const email = sanitizeText(customer?.email);
  // One name field at checkout (older carts may still send first and last names).
  const name =
    sanitizeText(customer?.name) ||
    [sanitizeText(customer?.firstName), sanitizeText(customer?.lastName)].filter(Boolean).join(" ");
  const phone = sanitizeText(customer?.phone);
  const address = sanitizeText(customer?.address);
  const city = sanitizeText(customer?.city);
  const notes = sanitizeText(customer?.notes);

  if (!email) {
    return { status: 400, body: { message: "Customer email is required." } };
  }

  let verifiedItems;

  try {
    const normalizedItems = normalizeCartItems(items);
    const requestedIds = normalizedItems.map((item) => item.id);
    const products = await fetchPublishedProductsByIds(requestedIds);

    if (products.length !== requestedIds.length) {
      return {
        status: 400,
        body: {
          message:
            "One or more selected products are unavailable. Please refresh your cart and try again.",
        },
      };
    }

    verifiedItems = buildVerifiedItems(normalizedItems, products);
  } catch (error) {
    const technicalMessage =
      error instanceof Error
        ? error.message
        : "Unknown product verification error";
    console.error("[paystack/initialize] product verification failed", {
      name: error instanceof Error ? error.name : "Error",
      message: technicalMessage,
    });

    return {
      status: 400,
      body: {
        message: technicalMessage.includes("Sanity")
          ? "We couldn't confirm product availability right now. Please try again shortly."
          : technicalMessage,
      },
    };
  }

  const deliveryFee = await calculateDeliveryFeePesewas();
  const itemsTotal = verifiedItems.reduce(
    (sum, item) => sum + item.amount * item.quantity,
    0,
  );
  const totalAmount = itemsTotal + deliveryFee;

  if (!Number.isInteger(totalAmount) || totalAmount <= 0) {
    return {
      status: 400,
      body: {
        message:
          "Your cart total is invalid. Please review your cart and try again.",
      },
    };
  }

  const reference = `${BRAND.paymentReferencePrefix}${Date.now()}`;

  const payload = {
    email,
    amount: String(totalAmount),
    currency: BRAND.currency,
    reference,
    callback_url: `${siteUrl}/checkout/success?reference=${reference}`,
    metadata: {
      customerName: name,
      phone,
      address,
      city,
      deliveryAddress: [address, city].filter(Boolean).join(", "),
      notes,
      items: verifiedItems,
      // What this site charged, checked again when the payment is confirmed (verify.js, webhook.js).
      deliveryFee,
      expectedTotal: totalAmount,
      custom_fields: [
        {
          display_name: "Phone",
          variable_name: "phone",
          value: phone,
        },
        {
          display_name: "Delivery Address",
          variable_name: "delivery_address",
          value: [address, city].filter(Boolean).join(", "),
        },
      ],
    },
  };

  try {
    const response = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    const result = await response.json();

    if (!response.ok || !result?.status || !result?.data?.access_code) {
      return {
        status: response.status || 400,
        body: {
          message:
            result?.message || "Unable to initialize Paystack transaction.",
        },
      };
    }

    return {
      status: 200,
      body: {
        accessCode: result.data.access_code,
        reference: result.data.reference,
      },
    };
  } catch (error) {
    console.error("[paystack/initialize] paystack request failed", {
      name: error instanceof Error ? error.name : "Error",
      message: error instanceof Error ? error.message : "Unknown error",
    });

    return {
      status: 500,
      body: {
        message: "Unable to connect to Paystack right now.",
      },
    };
  }
}

export default async function handler(req, res) {
  const result = await handleInitializeTransaction(req);
  return res.status(result.status).json(result.body);
}
