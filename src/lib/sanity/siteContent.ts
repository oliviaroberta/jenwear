import { businessConfig, businessContent } from "@/business";
import type {
  BenefitItem,
  BusinessConfig,
  BusinessContent,
  PromotionContent,
} from "@/types/business";
import {
  buildInstagramUrl,
  buildTikTokUrl,
  getOpeningHoursText,
  mergePhoneNumbers,
  normalizeWhatsAppNumber,
  type OpeningHoursEntry,
} from "@/lib/site-settings";
import { sanityClient } from "./client";
import { homePageQuery, siteSettingsQuery } from "./queries";
import {
  buildImageUrl,
  mapSanityCategory,
  mapSanityProduct,
  mapSanityVideo,
  type SanityCategory,
  type SanityImage,
  type SanityProduct,
  type SanityVideo,
  type StorefrontCategory,
  type StorefrontProduct,
} from "./storefront";

type SanityPhoneNumber = {
  value?: string | null;
};

type SanityContentPair = {
  title?: string | null;
  description?: string | null;
};

type SanitySiteSettings = {
  contactEmail?: string | null;
  phoneNumbers?: SanityPhoneNumber[] | null;
  whatsappNumber?: string | null;
  instagramHandle?: string | null;
  tiktokHandle?: string | null;
  openingHours?: OpeningHoursEntry[] | null;
  announcementBarText?: string | null;
};

type SanityHomePage = {
  heroHeading?: string | null;
  heroSubtext?: string | null;
  heroImage?: SanityImage;
  featuredCategories?: SanityCategory[] | null;
  featuredProducts?: SanityProduct[] | null;
  whyChooseUsItems?: SanityContentPair[] | null;
  brandStatement?: string | null;
  brandStatementImage?: SanityImage;
  howToOrderSteps?: SanityContentPair[] | null;
};

type SiteContentPayload = {
  siteSettings?: SanitySiteSettings | null;
  homePage?: SanityHomePage | null;
  message?: string;
  error?: string;
  details?: unknown;
};

let resolvedSiteContentCache: ResolvedSiteContent | null = null;
let resolvedSiteContentPromise: Promise<ResolvedSiteContent> | null = null;

type ResolvedHowToOrderStep = {
  title: string;
  description: string;
};

export type ResolvedSiteContent = {
  config: BusinessConfig & {
    phoneNumbers: string[];
    openingHoursEntries: OpeningHoursEntry[];
  };
  content: BusinessContent & {
    featuredCategoryCards: StorefrontCategory[];
    featuredProductCards: StorefrontProduct[];
    whyChooseUsItems: BenefitItem[];
    howToOrderSteps: ResolvedHowToOrderStep[];
  };
};

const defaultHowToOrderSteps: ResolvedHowToOrderStep[] = [
  {
    title: "Browse the collection.",
    description: "",
  },
  {
    title: "Select your preferred products.",
    description: "",
  },
  {
    title: "Add your items to cart.",
    description: "",
  },
  {
    title: "Complete secure checkout and confirm delivery.",
    description: "",
  },
];

function logDev(message: string, details?: unknown) {
  if (!import.meta.env.DEV) return;
  if (typeof details === "undefined") {
    console.info(`[sanity/site-content] ${message}`);
    return;
  }
  console.info(`[sanity/site-content] ${message}`, details);
}

function trimToValue(value?: string | null) {
  const nextValue = value?.trim();
  return nextValue ? nextValue : "";
}

function isSiteContentPayload(
  payload: unknown,
): payload is Required<Pick<SiteContentPayload, "siteSettings" | "homePage">> {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return false;
  }

  const nextPayload = payload as SiteContentPayload;
  const hasSiteSettings =
    typeof nextPayload.siteSettings === "object" ||
    typeof nextPayload.siteSettings === "undefined";
  const hasHomePage =
    typeof nextPayload.homePage === "object" ||
    typeof nextPayload.homePage === "undefined";

  return hasSiteSettings && hasHomePage;
}

function mergeBenefitItems(items?: SanityContentPair[] | null) {
  return businessContent.benefits.map((benefit, index) => {
    const item = items?.[index];

    return {
      ...benefit,
      title: trimToValue(item?.title) || benefit.title,
      description: trimToValue(item?.description) || benefit.description,
    };
  });
}

function mergeHowToOrderSteps(items?: SanityContentPair[] | null) {
  return defaultHowToOrderSteps.map((step, index) => {
    const item = items?.[index];

    return {
      title: trimToValue(item?.title) || step.title,
      description: trimToValue(item?.description) || step.description,
    };
  });
}

function resolveFeaturedCategories(categories?: SanityCategory[] | null) {
  return (categories || [])
    .filter((category): category is SanityCategory => Boolean(category?._id))
    .map(mapSanityCategory)
    .filter((category) => Boolean(category.image));
}

function resolveFeaturedProducts(products?: SanityProduct[] | null) {
  return (products || [])
    .filter(
      (product): product is SanityProduct =>
        Boolean(product?._id) && product.inStock === true,
    )
    .map(mapSanityProduct);
}

function resolvePromotion(homePage?: SanityHomePage | null): PromotionContent {
  const backgroundImage = homePage?.brandStatementImage?.asset?._id
    ? buildImageUrl(homePage.brandStatementImage, 1400, 900)
    : businessContent.promotion.backgroundImage;

  return {
    ...businessContent.promotion,
    text:
      trimToValue(homePage?.brandStatement) || businessContent.promotion.text,
    ...(backgroundImage ? { backgroundImage } : {}),
  };
}

function resolveConfig(
  siteSettings?: SanitySiteSettings | null,
): ResolvedSiteContent["config"] {
  const phoneNumbers = mergePhoneNumbers(siteSettings?.phoneNumbers);
  const openingHoursEntries = (siteSettings?.openingHours || []).filter(
    (entry): entry is OpeningHoursEntry =>
      Boolean(trimToValue(entry?.day)) && Boolean(trimToValue(entry?.hours)),
  );
  const resolvedOpeningHours = getOpeningHoursText(openingHoursEntries);

  return {
    ...businessConfig,
    email: trimToValue(siteSettings?.contactEmail) || businessConfig.email,
    phone: phoneNumbers.join(" / "),
    phoneNumbers,
    whatsapp: normalizeWhatsAppNumber(
      siteSettings?.whatsappNumber || businessConfig.whatsapp,
    ),
    openingHours: resolvedOpeningHours,
    openingHoursEntries:
      openingHoursEntries.length > 0
        ? openingHoursEntries
        : businessConfig.openingHours
          ? [{ day: "Hours", hours: businessConfig.openingHours }]
          : [],
    socialLinks: {
      ...businessConfig.socialLinks,
      ...(buildInstagramUrl(siteSettings?.instagramHandle)
        ? { instagram: buildInstagramUrl(siteSettings?.instagramHandle) }
        : {}),
      ...(buildTikTokUrl(siteSettings?.tiktokHandle)
        ? { tiktok: buildTikTokUrl(siteSettings?.tiktokHandle) }
        : {}),
    },
  };
}

function resolveContent(
  homePage?: SanityHomePage | null,
): ResolvedSiteContent["content"] {
  const featuredCategoryCards = resolveFeaturedCategories(
    homePage?.featuredCategories,
  );
  const featuredProductCards = resolveFeaturedProducts(
    homePage?.featuredProducts,
  );

  return {
    ...businessContent,
    announcement: businessContent.announcement,
    hero: {
      ...businessContent.hero,
      heading:
        trimToValue(homePage?.heroHeading) || businessContent.hero.heading,
      text: trimToValue(homePage?.heroSubtext) || businessContent.hero.text,
      image: homePage?.heroImage?.asset?._id
        ? buildImageUrl(homePage.heroImage, 1200, 1380)
        : businessContent.hero.image,
      imageAlt:
        trimToValue(homePage?.heroImage?.alt) || businessContent.hero.imageAlt,
    },
    promotion: resolvePromotion(homePage),
    featuredCategoryCards,
    featuredProductCards,
    whyChooseUsItems: mergeBenefitItems(homePage?.whyChooseUsItems),
    howToOrderSteps: mergeHowToOrderSteps(homePage?.howToOrderSteps),
  };
}

function mergeResolvedContent(
  siteSettings?: SanitySiteSettings | null,
  homePage?: SanityHomePage | null,
): ResolvedSiteContent {
  const config = resolveConfig(siteSettings);
  const content = resolveContent(homePage);

  return {
    config,
    content: {
      ...content,
      announcement:
        trimToValue(siteSettings?.announcementBarText) ||
        businessContent.announcement,
    },
  };
}

async function fetchSiteContentFromApi() {
  const response = await fetch("/api/sanity/content");
  const payload = (await response.json()) as unknown;

  if (!response.ok) {
    const errorPayload = payload as SiteContentPayload;
    throw new Error(
      errorPayload.message ||
        errorPayload.error ||
        "Unable to load site content.",
    );
  }

  if (!isSiteContentPayload(payload)) {
    const errorPayload = payload as SiteContentPayload;
    throw new Error(
      errorPayload.message ||
        errorPayload.error ||
        "Sanity site content API returned an invalid payload.",
    );
  }

  return mergeResolvedContent(payload.siteSettings, payload.homePage);
}

async function fetchSiteContentFromBrowserSanity() {
  const [siteSettings, homePage] = await Promise.all([
    sanityClient.fetch<SanitySiteSettings | null>(siteSettingsQuery),
    sanityClient.fetch<SanityHomePage | null>(homePageQuery),
  ]);

  return mergeResolvedContent(siteSettings, homePage);
}

export async function fetchResolvedSiteContent() {
  if (resolvedSiteContentCache) {
    return resolvedSiteContentCache;
  }

  if (!resolvedSiteContentPromise) {
    resolvedSiteContentPromise = (async () => {
      try {
        const apiContent = await fetchSiteContentFromApi();
        logDev("Loaded site content via local API route.");
        resolvedSiteContentCache = apiContent;
        return apiContent;
      } catch (apiError) {
        logDev(
          "Local site content API route failed, trying direct browser Sanity fetch.",
          apiError instanceof Error ? apiError.message : apiError,
        );
      }

      try {
        const browserContent = await fetchSiteContentFromBrowserSanity();
        logDev("Loaded site content directly from Sanity in the browser.");
        resolvedSiteContentCache = browserContent;
        return browserContent;
      } catch (browserError) {
        logDev(
          "Direct browser Sanity site content fetch failed. Using hardcoded defaults.",
          browserError instanceof Error ? browserError.message : browserError,
        );
        const fallbackContent = mergeResolvedContent(null, null);
        resolvedSiteContentCache = fallbackContent;
        return fallbackContent;
      }
    })();
  }

  try {
    return await resolvedSiteContentPromise;
  } finally {
    resolvedSiteContentPromise = null;
  }
}
