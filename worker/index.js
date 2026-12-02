/**
 * Cloudflare Worker entry.
 *
 * Static files (the Vite build in dist/) are served by the Workers Static Assets binding.
 * wrangler.jsonc sends only /api/* requests here (run_worker_first), so this file only routes API calls.
 * The handlers are the same ones used by the Vite dev middleware; this file only adapts the request and response.
 */
import { ConfigError, setRuntimeEnv } from "../api/config.js";
import { handleInitializeTransaction } from "../api/paystack/initialize.js";
import { handleVerifyTransaction } from "../api/paystack/verify.js";
import { handleEnquirySubmission } from "../api/enquiries.js";
import { handleSanityCatalog } from "../api/sanity/catalog.js";
import { handleSanityContent } from "../api/sanity/content.js";
import { handleSanityGallery } from "../api/sanity/gallery.js";
import { handleSanityReviews } from "../api/sanity/reviews.js";

const ROUTES = {
  "/api/paystack/initialize": handleInitializeTransaction,
  "/api/paystack/verify": handleVerifyTransaction,
  "/api/enquiries": handleEnquirySubmission,
  "/api/sanity/catalog": handleSanityCatalog,
  "/api/sanity/content": handleSanityContent,
  "/api/sanity/gallery": handleSanityGallery,
  "/api/sanity/reviews": handleSanityReviews,
};

/** Same security headers as the old netlify.toml and vercel.json, applied to API responses too. */
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

function jsonResponse(body, status) {
  const response = Response.json(body, { status });
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(name, value);
  }
  return response;
}

async function readBody(request) {
  if (request.method === "GET" || request.method === "HEAD") return {};

  const text = await request.text();
  if (!text) return {};

  return JSON.parse(text);
}

export default {
  async fetch(request, env) {
    setRuntimeEnv(env);

    const url = new URL(request.url);
    const handler = ROUTES[url.pathname];

    if (!handler) {
      if (url.pathname.startsWith("/api/")) {
        return jsonResponse({ message: "Not found." }, 404);
      }
      // Anything that is not an API route is a static file or the SPA fallback.
      return env.ASSETS.fetch(request);
    }

    let body;
    try {
      body = await readBody(request);
    } catch {
      return jsonResponse({ message: "Invalid request body." }, 400);
    }

    try {
      const headers = Object.fromEntries(request.headers.entries());
      const result = await handler({ method: request.method, headers, body });
      return jsonResponse(result.body, result.status);
    } catch (error) {
      // Configuration errors name the missing variable (never a value), so they are safe to show.
      if (error instanceof ConfigError) {
        return jsonResponse({ message: error.message }, 500);
      }
      console.error(
        "[worker] unhandled error",
        error instanceof Error ? error.message : "unknown",
      );
      return jsonResponse({ message: "Unexpected server error." }, 500);
    }
  },
};
