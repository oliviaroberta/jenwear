import type { Testimonial } from "@/types/business";
import { sanityClient } from "./client";
import { customerReviewsQuery } from "./queries";
import {
  buildImageUrl,
  mapSanityVideo,
  type SanityImage,
  type SanityVideo,
} from "./storefront";

type SanityReview = {
  _id: string;
  customerName?: string;
  review?: string;
  rating?: number;
  showInGallery?: boolean;
  customerImage?: SanityImage;
  reviewImage?: SanityImage;
  reviewVideo?: SanityVideo;
  product?: {
    name?: string;
    slug?: string;
  };
};

type ReviewsPayload = {
  reviews?: SanityReview[];
  message?: string;
  error?: string;
  details?: unknown;
};

let customerReviewsCache: Testimonial[] | null = null;
let customerReviewsPromise: Promise<Testimonial[]> | null = null;

function logDev(message: string, details?: unknown) {
  if (!import.meta.env.DEV) return;
  if (typeof details === "undefined") {
    console.info(`[sanity/reviews] ${message}`);
    return;
  }
  console.info(`[sanity/reviews] ${message}`, details);
}

function isReviewsPayload(
  payload: unknown,
): payload is Required<Pick<ReviewsPayload, "reviews">> {
  return Boolean(
    payload &&
    typeof payload === "object" &&
    !Array.isArray(payload) &&
    Array.isArray((payload as ReviewsPayload).reviews),
  );
}

function mapReview(review: SanityReview): Testimonial {
  const reviewVideo = mapSanityVideo(review.reviewVideo);

  return {
    id: review._id,
    name: review.customerName?.trim() || "Customer",
    review: review.review?.trim() || "",
    ...(typeof review.rating === "number"
      ? { rating: Math.max(1, Math.min(5, Math.round(review.rating))) }
      : {}),
    ...(review.customerImage?.asset?._id
      ? {
          image: buildImageUrl(review.customerImage, 240, 240),
          imageAlt:
            review.customerImage.alt?.trim() ||
            review.customerName?.trim() ||
            "Customer review",
        }
      : {}),
    ...(review.reviewImage?.asset?._id
      ? {
          reviewImage: buildImageUrl(review.reviewImage, 1200, 900),
          reviewImageAlt:
            review.reviewImage.alt?.trim() ||
            review.customerName?.trim() ||
            "Review image",
        }
      : {}),
    ...(reviewVideo ? { reviewVideo } : {}),
    ...(review.product?.name?.trim()
      ? { productName: review.product.name.trim() }
      : {}),
    ...(typeof review.showInGallery === "boolean"
      ? { showInGallery: review.showInGallery }
      : {}),
  };
}

async function fetchReviewsFromApi() {
  const response = await fetch("/api/sanity/reviews");
  const payload = (await response.json()) as unknown;

  if (!response.ok) {
    const errorPayload = payload as ReviewsPayload;
    throw new Error(
      errorPayload.message ||
        errorPayload.error ||
        "Unable to load customer reviews.",
    );
  }

  if (!isReviewsPayload(payload)) {
    const errorPayload = payload as ReviewsPayload;
    throw new Error(
      errorPayload.message ||
        errorPayload.error ||
        "Sanity reviews API returned an invalid payload.",
    );
  }

  return payload.reviews.map(mapReview).filter((review) => review.review);
}

async function fetchReviewsFromBrowserSanity() {
  const reviews =
    await sanityClient.fetch<SanityReview[]>(customerReviewsQuery);
  return (reviews || []).map(mapReview).filter((review) => review.review);
}

export async function fetchCustomerReviews() {
  if (customerReviewsCache) {
    return customerReviewsCache;
  }

  if (!customerReviewsPromise) {
    customerReviewsPromise = (async () => {
      try {
        const apiReviews = await fetchReviewsFromApi();
        logDev("Loaded customer reviews via local API route.");
        customerReviewsCache = apiReviews;
        return apiReviews;
      } catch (apiError) {
        logDev(
          "Local reviews API route failed, trying direct browser Sanity fetch.",
          apiError instanceof Error ? apiError.message : apiError,
        );
      }

      try {
        const browserReviews = await fetchReviewsFromBrowserSanity();
        logDev("Loaded customer reviews directly from Sanity in the browser.");
        customerReviewsCache = browserReviews;
        return browserReviews;
      } catch (browserError) {
        logDev(
          "Direct browser review fetch failed. Hiding the review section.",
          browserError instanceof Error ? browserError.message : browserError,
        );
        customerReviewsCache = [];
        return [];
      }
    })();
  }

  try {
    return await customerReviewsPromise;
  } finally {
    customerReviewsPromise = null;
  }
}
