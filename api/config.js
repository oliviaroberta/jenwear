/**
 * Server-side configuration shared by the API handlers.
 *
 * Values come from, in order:
 *   1. The Cloudflare Worker env object, passed in with setRuntimeEnv() (production and wrangler dev).
 *   2. process.env (Vite dev middleware, which loads .env).
 *
 * A value that is missing, empty, or still set to a TODO placeholder is treated as not configured.
 */

let runtimeEnv = {};

/** Thrown when required configuration is missing. The message names the variable, never its value. */
export class ConfigError extends Error {
  constructor(message) {
    super(message);
    this.name = "ConfigError";
  }
}

/** Called once by the Worker entry with the Worker's env bindings. */
export function setRuntimeEnv(env) {
  runtimeEnv = env ?? {};
}

function rawEnv(name) {
  const fromRuntime = runtimeEnv[name];
  if (typeof fromRuntime === "string") return fromRuntime;
  // process does not exist in Workers without nodejs_compat, so guard the access.
  return typeof process !== "undefined" ? process.env?.[name] : undefined;
}

/** Returns the trimmed value, or undefined when unset or still a TODO placeholder. */
export function readEnv(name) {
  const value = rawEnv(name)?.trim();
  return value && !value.startsWith("TODO") ? value : undefined;
}

/** Returns the value or throws a clear error naming the variable to fix. */
export function requireEnv(name) {
  const value = readEnv(name);
  if (!value) {
    throw new ConfigError(
      `${name} is not set. Copy .env.example to .env (or .dev.vars / wrangler.jsonc) and fill in the values.`,
    );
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

/** Verbose logging for the Sanity handlers. Off unless DEV_LOGGING is "true". */
export function isDevLogging() {
  return readEnv("DEV_LOGGING") === "true";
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
