import type { GalleryItem } from "@/types/business";
import { sanityClient } from "./client";
import { galleryItemsQuery } from "./queries";
import { mapSanityGalleryItem, type SanityGalleryItem } from "./storefront";

type GalleryPayload = {
  gallery?: SanityGalleryItem[];
  message?: string;
  error?: string;
  details?: unknown;
};

let galleryItemsCache: GalleryItem[] | null = null;
let galleryItemsPromise: Promise<GalleryItem[]> | null = null;

function logDev(message: string, details?: unknown) {
  if (!import.meta.env.DEV) return;
  if (typeof details === "undefined") {
    console.info(`[sanity/gallery] ${message}`);
    return;
  }
  console.info(`[sanity/gallery] ${message}`, details);
}

function isGalleryPayload(
  payload: unknown,
): payload is Required<Pick<GalleryPayload, "gallery">> {
  return Boolean(
    payload &&
    typeof payload === "object" &&
    !Array.isArray(payload) &&
    Array.isArray((payload as GalleryPayload).gallery),
  );
}

function sortGalleryItems(items: GalleryItem[]) {
  return [...items].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }

    const sortOrderA = a.sortOrder ?? 0;
    const sortOrderB = b.sortOrder ?? 0;
    if (sortOrderA !== sortOrderB) {
      return sortOrderA - sortOrderB;
    }

    return a.title.localeCompare(b.title);
  });
}

async function fetchGalleryFromApi() {
  const response = await fetch("/api/sanity/gallery");
  const payload = (await response.json()) as unknown;

  if (!response.ok) {
    const errorPayload = payload as GalleryPayload;
    throw new Error(
      errorPayload.message ||
        errorPayload.error ||
        "Unable to load the gallery.",
    );
  }

  if (!isGalleryPayload(payload)) {
    const errorPayload = payload as GalleryPayload;
    throw new Error(
      errorPayload.message ||
        errorPayload.error ||
        "Sanity gallery API returned an invalid payload.",
    );
  }

  return sortGalleryItems(
    payload.gallery
      .map(mapSanityGalleryItem)
      .filter((item): item is GalleryItem => Boolean(item)),
  );
}

async function fetchGalleryFromBrowserSanity() {
  const items =
    await sanityClient.fetch<SanityGalleryItem[]>(galleryItemsQuery);
  return sortGalleryItems(
    (items || [])
      .map(mapSanityGalleryItem)
      .filter((item): item is GalleryItem => Boolean(item)),
  );
}

export async function fetchGalleryItems() {
  if (galleryItemsCache) {
    return galleryItemsCache;
  }

  if (!galleryItemsPromise) {
    galleryItemsPromise = (async () => {
      try {
        const apiGallery = await fetchGalleryFromApi();
        logDev("Loaded gallery via local API route.");
        galleryItemsCache = apiGallery;
        return apiGallery;
      } catch (apiError) {
        logDev(
          "Local gallery API route failed, trying direct browser Sanity fetch.",
          apiError instanceof Error ? apiError.message : apiError,
        );
      }

      try {
        const browserGallery = await fetchGalleryFromBrowserSanity();
        logDev("Loaded gallery directly from Sanity in the browser.");
        galleryItemsCache = browserGallery;
        return browserGallery;
      } catch (browserError) {
        logDev(
          "Direct browser gallery fetch failed. Returning an empty gallery.",
          browserError instanceof Error ? browserError.message : browserError,
        );
        galleryItemsCache = [];
        return [];
      }
    })();
  }

  try {
    return await galleryItemsPromise;
  } finally {
    galleryItemsPromise = null;
  }
}
