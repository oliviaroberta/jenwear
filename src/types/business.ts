export type NavigationItem = {
  label: string;
  path: string;
};

export type SocialLinks = {
  instagram?: string;
  tiktok?: string;
  snapchat?: string;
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
  /** Vertical gap between sections, in px, for each screen size. */
  spacing: {
    sectionDesktop: number;
    sectionTablet: number;
    sectionPhone: number;
  };
  colors: {
    /** Page background. */
    background: string;
    /** Navbar, mobile menu and dropdown background (soft tint). */
    navBackground: string;
    /** Navbar bottom border, a darker shade of navBackground. */
    navBorder: string;
    /** Cards, image panels and muted surfaces. */
    surface: string;
    /** Alternate section background (cream). */
    secondary: string;
    /** Image backgrounds and placeholders (very light). */
    placeholder: string;
    /** Nude detail colour: lines, outlines, badges, quote marks. */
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
    /** Hairline divider (shop filter bar). */
    hairline: string;
    /** Footer background. */
    footer: string;
    /** Footer text. */
    footerForeground: string;
    /** Footer muted text. */
    footerMuted: string;
    /** Footer body text. */
    footerText: string;
    /** Footer secondary text (brand line, opening hours). */
    footerSubtle: string;
    /** Footer divider line. */
    footerDivider: string;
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

export type ProductSize = {
  size: string;
  inStock: boolean;
};

/** A shade of a beauty product (for example a lip gloss). */
export type ProductShade = {
  /** What customers see, e.g. "Pink" or "Nude Glow (Nude)". Also used in the cart and orders. */
  name: string;
  /** Swatch colour worked out from the colour name, or "" when unknown (then no dot is shown). */
  colour: string;
  inStock: boolean;
  image?: string;
  imageAlt?: string;
};

export type ServiceItem = {
  id: string;
  /** URL slug from Sanity. Used for /shop/:slug links. */
  slug?: string;
  name: string;
  /** False when the product is sold out (stock 0). */
  inStock?: boolean;
  /** Extra product images. The second one shows on hover (desktop). */
  galleryImages?: { image: string; alt: string }[];
  /** Optional sizes. When present, a size must be chosen before adding to cart. */
  sizes?: ProductSize[];
  /** Optional shades. When present, a shade must be chosen before adding to cart. */
  shades?: ProductShade[];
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
  /** Ticked as Bestseller in Sanity. Shown in the shop's Bestsellers tab. */
  bestseller?: boolean;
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
  instagramHandle?: string;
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

export type PromotionContent = {
  heading: string;
  text: string;
  buttonLabel: string;
  /** Where the button goes on the website, for example /shop. */
  buttonLink: string;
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

/** One slide of the homepage banner carousel. The heading may contain *word* for the italic accent. */
export type HeroSlide = {
  id: string;
  eyebrow: string;
  heading: string;
  text: string;
  buttonLabel: string;
  buttonLink: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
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
  benefits: BenefitItem[];
  faqs: FAQItem[];
  promotion: PromotionContent;
  copy: SiteCopy;
};

/**
 * All customer-facing UI copy that is not a page-level intro.
 * Lives in src/business so the client only edits one folder.
 */
export type SiteCopy = {
  clientCam: {
    heading: string;
    tagline: string;
    emptyTitle: string;
    ctaHeading: string;
    ctaText: string;
  };
  footer: {
    /** Short brand line under the footer logo. */
    tagline: string;
  };
  about: {
    storyEyebrow: string;
    storyHeading: string;
    storyParagraphs: string[];
    storyImage: string;
    storyImageAlt: string;
    storyImageLabel: string;
    founderName: string;
    founderTitle: string;
    brandStatement: string;
    valuesEyebrow: string;
    valuesHeading: string;
    values: Highlight[];
    ctaHeading: string;
    ctaText: string;
    ctaShop: string;
    ctaClientCam: string;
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
    orderMessage: (productName: string, size?: string, shade?: string) => string;
  };
};
