/**
 * Server-side configuration shared by the API handlers (api/ and netlify/functions/).
 *
 * Values come from environment variables (see .env.example). A value that is missing,
 * empty, or still set to a TODO placeholder is treated as not configured.
 */

/** Returns the trimmed env value, or undefined when unset or still a TODO placeholder. */
export function readEnv(name) {
  const value = process.env[name]?.trim();
  return value && !value.startsWith("TODO") ? value : undefined;
}

/** Returns the env value or throws a clear error naming the variable to fix. */
export function requireEnv(name) {
  const value = readEnv(name);
  if (!value) {
    throw new Error(`${name} is not set. Copy .env.example to .env and fill in the values for this site.`);
  }
  return value;
}

/** Sanity connection details. Throws if any are missing; never defaults to another project. */
export function getSanityConfig() {
  return {
    projectId: requireEnv("VITE_SANITY_PROJECT_ID"),
    dataset: requireEnv("VITE_SANITY_DATASET"),
    apiVersion: requireEnv("VITE_SANITY_API_VERSION"),
  };
}

/**
 * Store constants that are not secrets. Keep currency in sync with
 * businessConfig.currency in src/business/config.ts.
 */
export const BRAND = {
  currency: "GHS",
  orderIdPrefix: "JW",
  paymentReferencePrefix: "JW_",
};
