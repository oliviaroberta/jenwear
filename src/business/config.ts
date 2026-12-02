import type { BusinessConfig } from "@/types/business";

/**
 * Developer controlled identity and contact details for Jenwear.
 *
 * Every value marked TODO is still waiting on information from the client.
 * Search for "TODO" to find them all.
 */
export const businessConfig: BusinessConfig = {
  businessName: "Jenwear",
  tagline: "TODO: Jenwear tagline",
  // Placeholder image. Replace with the Jenwear logo in public/ or src/assets/.
  logo: "/placeholders/logo.svg",
  phone: "TODO: phone number(s), separated by /",
  whatsapp: "TODO: WhatsApp number in international format, e.g. 233XXXXXXXXX",
  email: "TODO: contact email",
  address: "TODO: business address or 'Online store based in Ghana'",
  openingHours: "TODO: opening hours",
  mapUrl: "",

  socialLinks: {
    instagram: "https://instagram.com/TODO",
    tiktok: "https://tiktok.com/@TODO",
  },

  navigation: [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/services" },
    { label: "Gallery", path: "/gallery" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ],

  primaryCta: {
    label: "Shop Now",
    href: "/services",
  },

  secondaryCta: {
    label: "View Cart",
    href: "/cart",
  },

  whatsappMessage:
    "Hello, I found Jenwear online and would like help choosing products.",

  copyright: "Jenwear. All rights reserved.",

  countryCode: "233",

  currency: {
    code: "GHS",
    locale: "en-GH",
  },
};
