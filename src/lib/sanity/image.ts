import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityConfig } from "./client";

const builder = createImageUrlBuilder({
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
});

export function urlFor(source: Record<string, unknown>) {
  return builder.image(source as never);
}
