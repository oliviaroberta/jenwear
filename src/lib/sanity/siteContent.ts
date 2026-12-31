import { businessConfig, businessContent } from "@/business";
import type {
  BenefitItem,
  HeroSlide,
  BusinessConfig,
  BusinessContent,
  FAQItem,
  PromotionContent,
  SiteCopy,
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
import {
  aboutPageQuery,
  deliveryReturnsQuery,
  faqsQuery,
  homePageQuery,
  siteSettingsQuery,
} from "./queries";
import {
  buildImageUrl,
  mapSanityCategory,
  mapSanityProduct,
  type SanityCategory,
  type SanityImage,
  type SanityProduct,
  type StorefrontCategory,
  type StorefrontProduct,
} from "./storefront";

/** One block of rich text from Sanity (Delivery & returns). Rendered by DeliveryReturnsPage. */
export type PortableTextSpan = {
  _type?: string;
  text?: string;
  marks?: string[];
};

export type PortableTextBlock = {
  _type: string;
  _key?: string;
  style?: string;
  listItem?: string;
  markDefs?: Array<{ _key: string; _type: string; href?: string }>;
  children?: PortableTextSpan[];
};

type SanityPhoneNumber = {
  value?: string | null;
};

type SanityContentPair = {
  title?: string | null;
  description?: string | null;
};

type SanitySiteSettings = {
  announcementBarEnabled?: boolean | null;
  announcementBarText?: string | null;
  contactEmail?: string | null;
  phoneNumbers?: SanityPhoneNumber[] | null;
  whatsappNumber?: string | null;
  whatsappMessage?: string | null;
  location?: string | null;
  openingHours?: OpeningHoursEntry[] | null;
  instagramHandle?: string | null;
  tiktokHandle?: string | null;
  footerTagline?: string | null;
  deliveryFee?: number | null;
};

type SanityPromotionalBanner = {
  enabled?: boolean | null;
  heading?: string | null;
  text?: string | null;
  buttonLabel?: string | null;
  buttonLink?: string | null;
  image?: SanityImage;
};

type SanityHomePage = {
  bannerEyebrow?: string | null;
  bannerHeading?: string | null;
  bannerItalicWord?: string | null;
  bannerText?: string | null;
  bannerButtonLabel?: string | null;
  bannerButtonLink?: string | null;
  bannerPhotos?: SanityImage[] | null;
  heroSlides?: SanityHeroSlide[] | null;
  featuredCategories?: SanityCategory[] | null;
  featuredProducts?: SanityProduct[] | null;
  whyHeading?: string | null;
  whyChooseUsItems?: SanityContentPair[] | null;
  howToOrderHeading?: string | null;
  howToOrderSteps?: SanityContentPair[] | null;
  promotionalBanner?: SanityPromotionalBanner | null;
};

type SanityAboutPage = {
  storyHeading?: string | null;
  storyParagraphs?: string[] | null;
  storyPhoto?: SanityImage;
  founderName?: string | null;
  brandStatement?: string | null;
  values?: SanityContentPair[] | null;
  ctaHeading?: string | null;
  ctaText?: string | null;
};

type SanityFaq = {
  _id: string;
  question?: string | null;
  answer?: string | null;
};

type SanityDeliveryReturns = {
  heading?: string | null;
  body?: PortableTextBlock[] | null;
};

type SiteContentPayload = {
  siteSettings?: SanitySiteSettings | null;
  homePage?: SanityHomePage | null;
  aboutPage?: SanityAboutPage | null;
  faqs?: SanityFaq[] | null;
  deliveryReturns?: SanityDeliveryReturns | null;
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

/** Shop banner: one set of text shown on every photo, plus the pool of slideshow photos. */
export type BannerContent = {
  eyebrow: string;
  heading: string;
  text: string;
  buttonLabel: string;
  buttonLink: string;
  /** Empty means the shop uses random product photos instead. */
  photos: { id: string; image: string; mobileImage?: string; imageAlt: string }[];
};

export type ResolvedSiteContent = {
  config: BusinessConfig & {
    phoneNumbers: string[];
    openingHoursEntries: OpeningHoursEntry[];
    /** Delivery fee in cedis added to every order (Sanity: Site settings > Checkout). 0 = free. */
    deliveryFee: number;
  };
  content: BusinessContent & {
    heroSlides: HeroSlide[];
    banner: BannerContent;
    featuredCategoryCards: StorefrontCategory[];
    featuredProductCards: StorefrontProduct[];
    whyChooseUsItems: BenefitItem[];
    howToOrderSteps: ResolvedHowToOrderStep[];
  };
  deliveryReturns: {
    heading: string;
    body: PortableTextBlock[];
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

/** Sanity text that is still a TODO placeholder is treated as empty. */
function realText(value?: string | null) {
  const nextValue = trimToValue(value);
  return nextValue.startsWith("TODO") ? "" : nextValue;
}

function isSiteContentPayload(payload: unknown): payload is SiteContentPayload {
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
  const sanitySteps = (items || []).filter((item) => trimToValue(item?.title));

  if (sanitySteps.length === 0) {
    return defaultHowToOrderSteps;
  }

  return sanitySteps.map((item) => ({
    title: trimToValue(item.title),
    description: trimToValue(item.description),
  }));
}

function resolveFeaturedCategories(categories?: SanityCategory[] | null) {
  return (categories || [])
    .filter((category): category is SanityCategory => Boolean(category?._id))
    .map(mapSanityCategory);
}

function resolveFeaturedProducts(products?: SanityProduct[] | null) {
  return (products || [])
    .filter(
      (product): product is SanityProduct =>
        Boolean(product?._id) && product.inStock === true,
    )
    .map(mapSanityProduct);
}

/** The banner only shows when it is switched on and has a heading. Otherwise it is hidden. */
function resolvePromotion(banner?: SanityPromotionalBanner | null): PromotionContent {
  const fallback = businessContent.promotion;

  if (banner?.enabled !== true) {
    return { ...fallback, heading: "" };
  }

  const backgroundImage =
    (banner.image?.asset?._id
      ? buildImageUrl(banner.image, 1400, 900)
      : undefined) || fallback.backgroundImage;

  return {
    heading: realText(banner.heading),
    text: realText(banner.text),
    buttonLabel: realText(banner.buttonLabel) || fallback.buttonLabel,
    buttonLink: trimToValue(banner.buttonLink) || fallback.buttonLink,
    ...(backgroundImage ? { backgroundImage } : {}),
  };
}

function resolveAboutCopy(about?: SanityAboutPage | null): SiteCopy["about"] {
  const fallback = businessContent.copy.about;
  const paragraphs = (about?.storyParagraphs || [])
    .map((paragraph) => trimToValue(paragraph))
    .filter(Boolean);
  const values = (about?.values || [])
    .filter((value) => trimToValue(value?.title))
    .map((value) => ({
      title: trimToValue(value.title),
      description: trimToValue(value.description),
    }));

  return {
    ...fallback,
    storyHeading: realText(about?.storyHeading) || fallback.storyHeading,
    storyParagraphs: paragraphs.length > 0 ? paragraphs : fallback.storyParagraphs,
    storyImage: about?.storyPhoto?.asset?._id
      ? buildImageUrl(about.storyPhoto, 900, 1200)
      : fallback.storyImage,
    storyImageAlt: trimToValue(about?.storyPhoto?.alt) || fallback.storyImageAlt,
    founderName: realText(about?.founderName) || fallback.founderName,
    brandStatement: realText(about?.brandStatement) || fallback.brandStatement,
    values: values.length > 0 ? values : fallback.values,
    ctaHeading: realText(about?.ctaHeading) || fallback.ctaHeading,
    ctaText: realText(about?.ctaText) || fallback.ctaText,
  };
}

function resolveFaqs(faqs?: SanityFaq[] | null): FAQItem[] {
  return (faqs || [])
    .filter((faq) => trimToValue(faq?.question) && trimToValue(faq?.answer))
    .map((faq) => ({
      id: faq._id,
      question: trimToValue(faq.question),
      answer: trimToValue(faq.answer),
    }));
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
    address: realText(siteSettings?.location) || businessConfig.address,
    phone: phoneNumbers.join(" / "),
    phoneNumbers,
    deliveryFee:
      typeof siteSettings?.deliveryFee === "number" &&
      Number.isFinite(siteSettings.deliveryFee) &&
      siteSettings.deliveryFee > 0
        ? siteSettings.deliveryFee
        : 0,
    whatsapp: normalizeWhatsAppNumber(
      siteSettings?.whatsappNumber || businessConfig.whatsapp,
    ),
    whatsappMessage:
      realText(siteSettings?.whatsappMessage) || businessConfig.whatsappMessage,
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

type SanityHeroSlide = {
  eyebrow?: string | null;
  heading?: string | null;
  italicWord?: string | null;
  text?: string | null;
  buttonLabel?: string | null;
  buttonLink?: string | null;
  desktopImage?: SanityImage;
  mobileImage?: SanityImage;
};

/**
 * Homepage banner slides from Sanity (up to five). A slide needs a photo and a headline.
 * With none, the static hero in content.ts is shown as a single slide.
 * Desktop photos are 2400px wide and phone photos 1080px, served as WebP by the Sanity CDN.
 */
function resolveHeroSlides(slides?: SanityHeroSlide[] | null): HeroSlide[] {
  const fallback = businessContent.hero;
  const usable = (slides || [])
    .filter((slide) => Boolean(slide?.desktopImage?.asset?._id) && trimToValue(slide?.heading))
    .slice(0, 5);

  if (usable.length === 0) {
    return [
      {
        id: "hero-fallback",
        eyebrow: fallback.eyebrow,
        heading: fallback.heading,
        text: fallback.text,
        buttonLabel: businessConfig.primaryCta.label,
        buttonLink: businessConfig.primaryCta.href,
        image: fallback.image,
        imageAlt: fallback.imageAlt,
      },
    ];
  }

  return usable.map((slide, index) => {
    const heading = trimToValue(slide.heading);
    const italicWord = realText(slide.italicWord);
    const mobileImage = slide.mobileImage?.asset?._id
      ? buildImageUrl(slide.mobileImage, 1080)
      : "";

    return {
      id: `hero-${index}`,
      eyebrow: realText(slide.eyebrow),
      heading: italicWord ? `${heading} *${italicWord}*` : heading,
      text: realText(slide.text),
      buttonLabel: realText(slide.buttonLabel),
      buttonLink: trimToValue(slide.buttonLink) || "/shop",
      image: buildImageUrl(slide.desktopImage, 2400),
      ...(mobileImage ? { mobileImage } : {}),
      imageAlt: trimToValue(slide.desktopImage?.alt) || fallback.imageAlt,
    };
  });
}

/**
 * The shop banner: text from Home page > Banner text, falling back to an older banner slide and then to
 * content.ts. Photos from Home page > Banner slideshow photos (2400px wide, 1080px for phones), falling
 * back to older banner slide photos; none means the shop shows random product photos.
 */
function resolveBanner(homePage?: SanityHomePage | null): BannerContent {
  const oldSlides = resolveHeroSlides(homePage?.heroSlides);
  const old = oldSlides[0];
  const heading = realText(homePage?.bannerHeading);
  const italicWord = realText(homePage?.bannerItalicWord);

  const photos = (homePage?.bannerPhotos || [])
    .filter((photo) => Boolean(photo?.asset?._id))
    .map((photo, index) => ({
      id: `banner-photo-${index}`,
      image: buildImageUrl(photo, 2400),
      mobileImage: buildImageUrl(photo, 1080),
      imageAlt: trimToValue(photo.alt) || "Jenwear",
    }));
  const oldPhotos = oldSlides
    .filter((slide) => slide.id !== "hero-fallback")
    .map((slide) => ({
      id: slide.id,
      image: slide.image,
      ...(slide.mobileImage ? { mobileImage: slide.mobileImage } : {}),
      imageAlt: slide.imageAlt,
    }));

  return {
    eyebrow: realText(homePage?.bannerEyebrow) || old?.eyebrow || "",
    heading: heading ? (italicWord ? `${heading} *${italicWord}*` : heading) : old?.heading || "",
    text: realText(homePage?.bannerText) || old?.text || "",
    buttonLabel: realText(homePage?.bannerButtonLabel) || old?.buttonLabel || "",
    buttonLink: trimToValue(homePage?.bannerButtonLink) || old?.buttonLink || "/",
    photos: photos.length > 0 ? photos : oldPhotos,
  };
}

function resolveContent(
  homePage?: SanityHomePage | null,
  aboutPage?: SanityAboutPage | null,
  faqs?: SanityFaq[] | null,
): ResolvedSiteContent["content"] {
  const featuredCategoryCards = resolveFeaturedCategories(
    homePage?.featuredCategories,
  );
  const featuredProductCards = resolveFeaturedProducts(
    homePage?.featuredProducts,
  );

  return {
    ...businessContent,
    hero: businessContent.hero,
    heroSlides: resolveHeroSlides(homePage?.heroSlides),
    banner: resolveBanner(homePage),
    copy: {
      ...businessContent.copy,
      about: resolveAboutCopy(aboutPage),
      home: {
        ...businessContent.copy.home,
        whyHeading: realText(homePage?.whyHeading) || businessContent.copy.home.whyHeading,
        howToOrderHeading:
          realText(homePage?.howToOrderHeading) || businessContent.copy.home.howToOrderHeading,
      },
    },
    faqs: resolveFaqs(faqs),
    promotion: resolvePromotion(homePage?.promotionalBanner),
    featuredCategoryCards,
    featuredProductCards,
    whyChooseUsItems: mergeBenefitItems(homePage?.whyChooseUsItems),
    howToOrderSteps: mergeHowToOrderSteps(homePage?.howToOrderSteps),
  };
}

function resolveDeliveryReturns(deliveryReturns?: SanityDeliveryReturns | null) {
  return {
    heading: realText(deliveryReturns?.heading) || "Delivery & returns",
    body: deliveryReturns?.body || [],
  };
}

function mergeResolvedContent(payload: SiteContentPayload | null): ResolvedSiteContent {
  const siteSettings = payload?.siteSettings;
  const config = resolveConfig(siteSettings);
  const content = resolveContent(payload?.homePage, payload?.aboutPage, payload?.faqs);

  // The announcement bar is hidden when switched off, or when its text is empty or a TODO.
  const announcement =
    siteSettings?.announcementBarEnabled === false
      ? ""
      : realText(siteSettings?.announcementBarText) || businessContent.announcement;

  return {
    config,
    content: {
      ...content,
      announcement,
      copy: {
        ...content.copy,
        footer: {
          tagline:
            realText(siteSettings?.footerTagline) || businessContent.copy.footer.tagline,
        },
      },
    },
    deliveryReturns: resolveDeliveryReturns(payload?.deliveryReturns),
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

  return mergeResolvedContent(payload);
}

async function fetchSiteContentFromBrowserSanity() {
  const [siteSettings, homePage, aboutPage, faqs, deliveryReturns] =
    await Promise.all([
      sanityClient.fetch<SanitySiteSettings | null>(siteSettingsQuery),
      sanityClient.fetch<SanityHomePage | null>(homePageQuery),
      sanityClient.fetch<SanityAboutPage | null>(aboutPageQuery),
      sanityClient.fetch<SanityFaq[] | null>(faqsQuery),
      sanityClient.fetch<SanityDeliveryReturns | null>(deliveryReturnsQuery),
    ]);

  return mergeResolvedContent({
    siteSettings,
    homePage,
    aboutPage,
    faqs,
    deliveryReturns,
  });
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
        const fallbackContent = mergeResolvedContent(null);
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
