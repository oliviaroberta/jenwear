export type NavigationItem = {
  label: string;
  path: string;
};

export type SocialLinks = {
  instagram?: string;
  tiktok?: string;
  facebook?: string;
};

export type CallToAction = {
  label: string;
  href: string;
};

export type BusinessConfig = {
  businessName: string;
  tagline: string;
  /** Black logo mark, for light backgrounds. */
  logo: string;
  /** White logo mark, for dark backgrounds. */
  logoOnDark: string;
  /** Social share image path, 1200x630. */
  ogImage: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  openingHours?: string;
  mapUrl?: string;
  socialLinks: SocialLinks;
  navigation: NavigationItem[];
  primaryCta: CallToAction;
  secondaryCta: CallToAction;
  whatsappMessage: string;
  copyright: string;
  /** International dialling code without "+", used to normalise local numbers (e.g. "233" for Ghana). */
  countryCode: string;
  /** Currency used for display and payment. */
  currency: {
    code: string;
    locale: string;
  };
};

export type ThemeConfig = {
  colors: {
    /** Page background. */
    background: string;
    /** Cards, image panels and muted surfaces. */
    surface: string;
    /** Alternate section background (cream). */
    secondary: string;
    /** Image placeholders and image panels (nude). */
    nude: string;
    /** Main text colour. */
    text: string;
    /** Primary buttons: background. */
    primary: string;
    /** Primary buttons: text. */
    primaryForeground: string;
    /** Primary button hover background. */
    primaryHover: string;
    /** Secondary text. */
    mutedText: string;
    /** Decorative accent: thin lines, active underline, small icons, badges. */
    accent: string;
    /** Accent text: links, eyebrow labels. */
    accentText: string;
    /** Dividers and card borders. */
    border: string;
    /** Form field borders. */
    input: string;
    /** Focus rings. */
    ring: string;
    /** Footer background. */
    footer: string;
    /** Footer text. */
    footerForeground: string;
    /** Footer muted text. */
    footerMuted: string;
    /** Errors and validation messages. */
    destructive: string;
    /** Success confirmations. */
    success: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  radius: {
    button: string;
    card: string;
    image: string;
  };
  shadows: {
    card: string;
    hover: string;
  };
};

export type ServiceItem = {
  id: string;
  name: string;
  description: string;
  searchText?: string;
  price: string;
  amount: number;
  newArrival?: boolean;
  launchDate?: string;
  originalPrice?: string;
  originalAmount?: number;
  onSale?: boolean;
  image: string;
  category?: string;
  featured?: boolean;
  whatsappMessage?: string;
};

export type MediaVideo = {
  url: string;
  accessibilityLabel: string;
  title?: string;
  posterImage?: string;
  posterAlt?: string;
  mimeType?: string;
  originalFilename?: string;
  autoplay?: boolean;
  loop?: boolean;
};

export type GalleryItem = {
  id: string;
  title: string;
  slug?: string;
  mediaType: "Image" | "Video";
  image?: string;
  alt: string;
  video?: MediaVideo;
  caption?: string;
  customerName?: string;
  categoryName?: string;
  categorySlug?: string;
  productId?: string;
  productName?: string;
  productSlug?: string;
  featured?: boolean;
  sortOrder?: number;
  orientation?: "portrait" | "landscape" | "square";
};

export type Testimonial = {
  id: string;
  name: string;
  role?: string;
  productName?: string;
  review: string;
  rating?: number;
  image?: string;
  imageAlt?: string;
  reviewImage?: string;
  reviewImageAlt?: string;
  reviewVideo?: MediaVideo;
  showInGallery?: boolean;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type Highlight = {
  title: string;
  description: string;
};

export type AboutContent = {
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
  image: string;
  highlights: Highlight[];
  values: Highlight[];
  milestones: { year: string; title: string; description: string }[];
};

export type PromotionContent = {
  heading: string;
  text: string;
  buttonLabel: string;
  backgroundImage?: string;
};

export type BenefitItem = {
  id: string;
  icon: "sparkles" | "heart" | "clock" | "truck";
  title: string;
  description: string;
};

export type PageIntro = {
  eyebrow?: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
};

export type HeroContent = {
  eyebrow: string;
  heading: string;
  text: string;
  image: string;
  imageAlt: string;
  trustIndicators: string[];
};

export type BusinessContent = {
  announcement: string;
  hero: HeroContent;
  pages: {
    home: PageIntro;
    about: PageIntro;
    services: PageIntro;
    gallery: PageIntro;
    contact: PageIntro;
    notFound: PageIntro;
  };
  about: AboutContent;
  benefits: BenefitItem[];
  faqs: FAQItem[];
  promotion: PromotionContent;
  copy: SiteCopy;
};

export type OfferIcon = "sparkles" | "heart" | "watch" | "stars" | "gem";

/**
 * All customer-facing UI copy that is not a page-level intro.
 * Lives in src/business so the client only edits one folder.
 */
export type SiteCopy = {
  about: {
    heroEyebrow: string;
    heroHeading: string;
    heroText: string;
    heroImageAlt: string;
    storyEyebrow: string;
    storyHeading: string;
    storyParagraphs: string[];
    offersEyebrow: string;
    offersHeading: string;
    offers: { title: string; description: string; icon: OfferIcon }[];
    valuesEyebrow: string;
    valuesHeading: string;
    valuesText: string;
    whyEyebrow: string;
    whyHeading: string;
    whyReasons: Highlight[];
  };
  home: {
    whyEyebrow: string;
    whyHeading: string;
    howToOrderEyebrow: string;
    howToOrderHeading: string;
    howToOrderDescription: string;
    newCollectionEyebrow: string;
    newCollectionHeading: string;
    newCollectionDescription: string;
    newCollectionCta: string;
  };
  contact: {
    detailsEyebrow: string;
    detailsHeading: string;
    detailsText: string;
    shopCta: string;
    faqEyebrow: string;
    faqHeading: string;
    faqDescription: string;
    enquiryFailure: string;
  };
  services: {
    newArrivalsHint: string;
    categoryHint: string;
    collectionDescriptionFallback: string;
  };
  sale: {
    title: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
  };
  checkoutSuccess: {
    heading: string;
    description: string;
    thankYou: string;
    followUp: string;
  };
  product: {
    categoryFallback: string;
    descriptionFallback: string;
    qualityTitle: string;
    qualityText: string;
    checkoutTitle: string;
    checkoutText: string;
    helpTitle: string;
    helpText: string;
    /** WhatsApp pre-filled message when ordering a specific product. */
    orderMessage: (productName: string) => string;
  };
};
