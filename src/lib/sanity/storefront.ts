import { businessContent } from "@/business";
import { resolveEffectivePrice } from "@/lib/product-pricing";
import type { GalleryItem, MediaVideo, ServiceItem } from "@/types/business";
import { sanityClient } from "./client";
import { urlFor } from "./image";
import { categoriesQuery, productsQuery } from "./queries";
import { shadeLabel } from "../../../api/shades.js";

export type SanityImageAsset = {
  _id?: string;
  url?: string;
};

/** Colour names that browsers don't know, mapped to a close swatch colour. */
const EXTRA_SWATCHES: Record<string, string> = {
  nude: "#E3BC9A",
  "light nude": "#EBCFB4",
  "dark nude": "#B98A6A",
  berry: "#8E2C48",
  wine: "#722F37",
  burgundy: "#800020",
  mocha: "#7B5B4A",
  caramel: "#C68E5A",
  cherry: "#990F02",
  mauve: "#B784A7",
  rose: "#E8A0A8",
  "rose gold": "#B76E79",
  champagne: "#F1DDC4",
  peach: "#FFCBA4",
  clear: "#F4F1EC",
  nudepink: "#E6B7A9",
  "nude pink": "#E6B7A9",
  cocoa: "#6B4A3A",
  espresso: "#3B2A22",
  mint: "#AAF0D1",
  lilac: "#C8A2C8",
  cream: "#FFFDD0",
  "baby pink": "#F4C2C2",
  "hot pink": "#FF69B4",
};

/**
 * A swatch colour for the colour name she typed in Sanity ("Pink", "Nude"). Empty when it isn't a
 * colour the browser or the list above knows: the shade then shows as a text button without a dot.
 */
function swatchColour(name?: string | null): string {
  const value = (name || "").trim();
  if (!value) return "";
  const key = value.toLowerCase();
  if (EXTRA_SWATCHES[key]) return EXTRA_SWATCHES[key];
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) return value;
  if (typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("color", key)) return key;
  return "";
}

export type SanityImage = {
  alt?: string;
  hotspot?: unknown;
  crop?: unknown;
  asset?: SanityImageAsset;
};

export type SanityFileAsset = {
  _id?: string;
  url?: string;
  mimeType?: string;
  originalFilename?: string;
};

export type SanityVideo = {
  title?: string;
  accessibilityLabel?: string;
  autoplay?: boolean;
  loop?: boolean;
  posterImage?: SanityImage;
  videoFile?: {
    asset?: SanityFileAsset;
  };
};

export type SanityCategory = {
  _id: string;
  title: string;
  slug?: string;
  shortDescription?: string;
  sortOrder?: number;
  image?: SanityImage;
};

export type SanityProduct = {
  _id: string;
  name: string;
  slug?: string;
  price?: number;
  onSale?: boolean;
  salePrice?: number;
  shortDescription?: string;
  fullDescription?: string;
  inStock?: boolean;
  sizes?: { size?: string; inStock?: boolean }[];
  shades?: { name?: string; colour?: string; inStock?: boolean; image?: SanityImage }[];
  featured?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  launchDate?: string;
  sortOrder?: number;
  mainImage?: SanityImage;
  galleryImages?: SanityImage[];
  category?: SanityCategory;
};

export type SanityGalleryItem = {
  _id: string;
  title?: string;
  mediaType?: "Image" | "Video";
  image?: SanityImage;
  video?: SanityVideo;
  caption?: string;
  customerName?: string;
  instagramHandle?: string;
  product?: {
    _id?: string;
    name?: string;
    slug?: string;
  };
  featured?: boolean;
  sortOrder?: number;
};

export type StorefrontCategory = {
  id: string;
  name: string;
  slug?: string | undefined;
  image: string;
  description: string;
  sortOrder: number;
};

export type StorefrontProduct = ServiceItem & {
  imageAlt: string;
  sortOrder?: number;
  galleryImages: Array<{
    image: string;
    alt: string;
  }>;
  slug?: string | undefined;
};

type CatalogPayload = {
  categories?: SanityCategory[];
  products?: SanityProduct[];
  message?: string;
  error?: string;
  details?: unknown;
};

type StorefrontCatalog = {
  categories: StorefrontCategory[];
  products: StorefrontProduct[];
};

let storefrontCatalogCache: StorefrontCatalog | null = null;
let storefrontCatalogPromise: Promise<StorefrontCatalog> | null = null;

export function buildImageUrl(
  image?: SanityImage,
  width = 1200,
  height?: number,
) {
  if (!image?.asset?._id) return image?.asset?.url || "";

  const builder = urlFor(image as Record<string, unknown>)
    .width(width)
    .auto("format");
  return height ? builder.height(height).fit("crop").url() : builder.url();
}

export function mapSanityVideo(video?: SanityVideo): MediaVideo | undefined {
  if (!video) {
    return undefined;
  }

  const url = video.videoFile?.asset?.url?.trim();
  const accessibilityLabel = video.accessibilityLabel?.trim();

  if (!url || !accessibilityLabel) {
    return undefined;
  }

  return {
    url,
    accessibilityLabel,
    ...(video.title?.trim() ? { title: video.title.trim() } : {}),
    ...(video.posterImage?.asset?._id
      ? {
          posterImage: buildImageUrl(video.posterImage, 1200, 1200),
          posterAlt: video.posterImage.alt?.trim() || accessibilityLabel,
        }
      : {}),
    ...(video.videoFile?.asset?.mimeType
      ? { mimeType: video.videoFile.asset.mimeType }
      : {}),
    ...(video.videoFile?.asset?.originalFilename
      ? { originalFilename: video.videoFile.asset.originalFilename }
      : {}),
    ...(video.autoplay ? { autoplay: true } : {}),
    ...(video.loop ? { loop: true } : {}),
  };
}

export function mapSanityCategory(
  category: SanityCategory,
): StorefrontCategory {
  return {
    id: category._id,
    // Trimmed: a stray space typed in Sanity ("Tops ") must not stop the category filter matching.
    name: (category.title || "").trim(),
    image: buildImageUrl(category.image, 900, 1080),
    description:
      category.shortDescription?.trim() ||
      businessContent.copy.services.collectionDescriptionFallback,
    sortOrder: category.sortOrder ?? 0,
    ...(category.slug ? { slug: category.slug } : {}),
  };
}

export function mapSanityProduct(product: SanityProduct): StorefrontProduct {
  const price = resolveEffectivePrice(
    product.price,
    product.onSale,
    product.salePrice,
  );
  const description =
    product.fullDescription?.trim() ||
    product.shortDescription?.trim() ||
    businessContent.copy.product.descriptionFallback;
  const searchText = [
    product.shortDescription?.trim(),
    product.fullDescription?.trim(),
  ]
    .filter(Boolean)
    .join(" ");
  // Cut once to the cards' 3:4 shape, around the photo's focus point (the "hotspot" set in Sanity),
  // so every card is the same size and the photo fills it without being cropped twice.
  const image = buildImageUrl(product.mainImage, 900, 1200);
  const category =
    product.category?.title?.trim() || businessContent.copy.product.categoryFallback;

  return {
    id: product._id,
    name: product.name,
    category,
    featured: Boolean(product.featured),
    ...(product.bestseller ? { bestseller: true } : {}),
    ...(product.slug ? { slug: product.slug } : {}),
    inStock: product.inStock !== false,
    sizes: (product.sizes || [])
      .filter((item) => Boolean(item?.size?.trim()))
      .map((item) => ({
        size: (item.size || "").trim(),
        inStock: item.inStock !== false,
      })),
    shades: (product.shades || [])
      .filter((item) => Boolean(shadeLabel(item)))
      .map((item) => ({
        name: shadeLabel(item),
        colour: swatchColour(item.colour),
        inStock: item.inStock !== false,
        ...(item.image?.asset?._id ? { image: buildImageUrl(item.image, 600), imageAlt: item.image.alt?.trim() || shadeLabel(item) } : {}),
      })),
    ...(typeof product.sortOrder === "number"
      ? { sortOrder: product.sortOrder }
      : {}),
    ...(product.newArrival ? { newArrival: true } : {}),
    ...(product.launchDate?.trim()
      ? { launchDate: product.launchDate.trim() }
      : {}),
    price: price.label,
    amount: price.amount,
    ...(price.onSale
      ? {
          onSale: true,
          ...(typeof price.originalAmount === "number"
            ? { originalAmount: price.originalAmount }
            : {}),
          ...(price.originalLabel
            ? { originalPrice: price.originalLabel }
            : {}),
        }
      : {}),
    image,
    imageAlt: product.mainImage?.alt?.trim() || product.name,
    description,
    ...(searchText ? { searchText } : {}),
    whatsappMessage: businessContent.copy.product.orderMessage(product.name),
    galleryImages: (product.galleryImages || [])
      .map((galleryImage) => ({
        image: buildImageUrl(galleryImage, 900, 1200),
        alt: galleryImage.alt?.trim() || product.name,
      }))
      .filter((item) => Boolean(item.image)),
    ...(product.slug ? { slug: product.slug } : {}),
  };
}

export function mapSanityGalleryItem(
  item: SanityGalleryItem,
): GalleryItem | null {
  const mediaType = item.mediaType === "Video" ? "Video" : "Image";
  // Width only, so the photo keeps its natural portrait or landscape shape.
  const image = buildImageUrl(item.image, 900);
  const video = mapSanityVideo(item.video);
  const customerName = item.customerName?.trim() || "";
  const alt =
    item.image?.alt?.trim() ||
    item.video?.posterImage?.alt?.trim() ||
    video?.accessibilityLabel ||
    (customerName ? `Customer ${customerName} wearing Jenwear` : "") ||
    item.title?.trim() ||
    "Client Cam photo";

  if (mediaType === "Image" && !image) {
    return null;
  }

  if (mediaType === "Video" && !video?.url) {
    return null;
  }

  return {
    id: item._id,
    title: item.title?.trim() || "Gallery item",
    mediaType,
    ...(image ? { image } : {}),
    ...(video ? { video } : {}),
    alt,
    ...(item.caption?.trim() ? { caption: item.caption.trim() } : {}),
    ...(item.customerName?.trim()
      ? { customerName: item.customerName.trim() }
      : {}),
    ...(item.instagramHandle?.trim()
      ? { instagramHandle: item.instagramHandle.trim().replace(/^@/, "") }
      : {}),
    ...(item.product?.name?.trim()
      ? { productName: item.product.name.trim() }
      : {}),
    ...(item.product?._id?.trim()
      ? { productId: item.product._id.trim() }
      : {}),
    ...(item.product?.slug?.trim()
      ? { productSlug: item.product.slug.trim() }
      : {}),
    ...(item.featured ? { featured: true } : {}),
    ...(typeof item.sortOrder === "number"
      ? { sortOrder: item.sortOrder }
      : {}),
  };
}

function mapCatalog(categories: SanityCategory[], products: SanityProduct[]) {
  return {
    categories: categories.map(mapSanityCategory),
    products: products.map(mapSanityProduct),
  };
}

function isCatalogPayload(
  payload: unknown,
): payload is Required<Pick<CatalogPayload, "categories" | "products">> {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return false;
  }

  return (
    Array.isArray((payload as CatalogPayload).categories) &&
    Array.isArray((payload as CatalogPayload).products)
  );
}

function assertStorefrontCatalog(catalog: StorefrontCatalog, source: string) {
  if (!Array.isArray(catalog.categories) || !Array.isArray(catalog.products)) {
    throw new Error(`${source} did not return a valid catalog.`);
  }

  return catalog;
}

function logDev(message: string, details?: unknown) {
  if (!import.meta.env.DEV) return;
  if (typeof details === "undefined") {
    console.info(`[sanity/storefront] ${message}`);
    return;
  }
  console.info(`[sanity/storefront] ${message}`, details);
}

async function fetchCatalogFromApi() {
  const response = await fetch("/api/sanity/catalog");
  const payload = (await response.json()) as unknown;

  if (!response.ok) {
    const errorPayload = payload as CatalogPayload;
    throw new Error(
      errorPayload.message ||
        errorPayload.error ||
        "Unable to load Sanity catalog.",
    );
  }

  if (!isCatalogPayload(payload)) {
    const catalogPayload = payload as CatalogPayload;
    throw new Error(
      catalogPayload.message ||
        catalogPayload.error ||
        "Sanity catalog API did not return valid products and categories arrays.",
    );
  }

  return assertStorefrontCatalog(
    mapCatalog(payload.categories, payload.products),
    "Sanity catalog API",
  );
}

async function fetchCatalogFromBrowserSanity() {
  const [categories, products] = await Promise.all([
    sanityClient.fetch<SanityCategory[]>(categoriesQuery),
    sanityClient.fetch<SanityProduct[]>(productsQuery),
  ]);

  return mapCatalog(categories || [], products || []);
}

export async function fetchStorefrontCatalog() {
  if (storefrontCatalogCache) {
    return storefrontCatalogCache;
  }

  if (!storefrontCatalogPromise) {
    storefrontCatalogPromise = (async () => {
      try {
        const apiCatalog = await fetchCatalogFromApi();
        assertStorefrontCatalog(apiCatalog, "Sanity catalog API");
        logDev("Loaded catalog via local API route.");
        storefrontCatalogCache = apiCatalog;
        return apiCatalog;
      } catch (apiError) {
        logDev(
          "Local API route failed, trying direct browser Sanity fetch.",
          apiError instanceof Error ? apiError.message : apiError,
        );
      }

      try {
        const browserCatalog = await fetchCatalogFromBrowserSanity();
        assertStorefrontCatalog(browserCatalog, "Direct browser Sanity");
        logDev("Loaded catalog directly from Sanity in the browser.");
        storefrontCatalogCache = browserCatalog;
        return browserCatalog;
      } catch (browserError) {
        logDev(
          "Direct browser Sanity fetch failed.",
          browserError instanceof Error ? browserError.message : browserError,
        );
        const emptyCatalog = {
          categories: [],
          products: [],
        };
        storefrontCatalogCache = emptyCatalog;
        return emptyCatalog;
      }
    })();
  }

  try {
    return await storefrontCatalogPromise;
  } finally {
    storefrontCatalogPromise = null;
  }
}
