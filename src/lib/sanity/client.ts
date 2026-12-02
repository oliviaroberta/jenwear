import { createClient } from "@sanity/client";

/**
 * Reads a required VITE_ variable and fails with a clear message when it is
 * missing or still set to a TODO placeholder (see .env.example).
 */
function requireEnv(name: string, value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  if (!trimmed || trimmed.startsWith("TODO")) {
    throw new Error(
      `${name} is not set. Copy .env.example to .env and fill in the Sanity values for this site.`,
    );
  }
  return trimmed;
}

const projectId = requireEnv(
  "VITE_SANITY_PROJECT_ID",
  import.meta.env["VITE_SANITY_PROJECT_ID"],
);
const dataset = requireEnv(
  "VITE_SANITY_DATASET",
  import.meta.env["VITE_SANITY_DATASET"],
);
const apiVersion = requireEnv(
  "VITE_SANITY_API_VERSION",
  import.meta.env["VITE_SANITY_API_VERSION"],
);

export const sanityConfig = {
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
};

export const sanityClient = createClient(sanityConfig);
