import type { ThemeConfig } from "@/types/business";

/**
 * "Soft Luxe" theme. Brand values are injected as CSS variables (see src/lib/theme-css.ts).
 *
 * Rules:
 * - Every section background is white. The footer is the only black area.
 * - Nude (#C9B39A) is a detail colour only: lines, outlines, badges, quote marks. Never text on white.
 * - Caramel (#8A6E54) is the text accent: eyebrows, italic accent words, focus rings.
 * - Contrast ratios are listed beside each colour (WCAG 2.x).
 */
export const theme: ThemeConfig = {
  // One vertical rhythm for the whole site. Sections use this as padding-top only, so the gap
  // between two sections is exactly one value. Tablet is up to 1024px, phone up to 640px.
  spacing: {
    sectionDesktop: 64,
    sectionTablet: 48,
    sectionPhone: 40,
  },

  colors: {
    // Page and section background. Text on it: 18.9:1.
    background: "#FFFFFF",
    // Navbar, mobile menu, search dropdown and the announcement bar: a soft tint. Text on it is black (about 15:1).
    // To try baby pink instead, use "#F7E1E5" and the border "#EECBD2".
    navBackground: "#F1E6DA",
    // Navbar bottom border: a slightly darker shade of the tint.
    navBorder: "#E4D5C4",
    // Cards and boxes: white.
    surface: "#FFFFFF",
    // Light hover fill (quantity buttons, dropdown rows). Text on it: 17.5:1.
    secondary: "#F6F4F1",
    // Image backgrounds and placeholders. Caramel text is NOT used on this colour (4.3:1).
    placeholder: "#F6F4F1",
    // Nude: thin lines, outlines, badges, quote marks, dividers. Decorative only (2.0:1 on white).
    nude: "#C9B39A",

    // Main text, primary buttons and the footer. White on it: 18.9:1.
    text: "#111111",
    primary: "#111111",
    primaryForeground: "#FFFFFF",
    // Primary button hover. White on it: 12.6:1.
    primaryHover: "#333333",

    // Secondary text. 9.2:1 on white, 8.4:1 on placeholder.
    mutedText: "#4A4744",

    // Active nav underline and other thin accent lines: nude.
    accent: "#C9B39A",
    // Caramel: eyebrow labels, italic accent words, small icons and numbers. 4.7:1 on white.
    accentText: "#8A6E54",

    // Card and divider lines: nude.
    border: "#C9B39A",
    // Input borders, as specified. Decorative contrast only: 1.5:1 on white.
    input: "#DDD2C3",
    // Focus ring: caramel. 4.7:1 on white.
    ring: "#8A6E54",

    // Hairline dividers on the shop filter bar.
    hairline: "#ECE6DE",

    // Footer: black, white text. Muted footer text: 7.4:1 on black.
    footer: "#111111",
    footerForeground: "#FFFFFF",
    footerMuted: "#A8A19A",
    // Footer body text, secondary footer text and the divider line above the bottom bar.
    footerText: "#E9E4DE",
    footerSubtle: "#BDB5AB",
    footerDivider: "#3A342E",

    // Error text. 7.6:1 on white.
    destructive: "#9B2C1F",
    // Success text. 6.2:1 on white.
    success: "#3F6B3A",
  },

  fonts: {
    heading: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
    body: "'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif",
  },

  radius: {
    // Square buttons.
    button: "0px",
    // Essentially square cards and images (0-2px).
    card: "2px",
    image: "2px",
  },

  shadows: {
    // Very soft, neutral.
    card: "0 14px 36px rgba(17, 17, 17, 0.05)",
    hover: "0 18px 44px rgba(17, 17, 17, 0.09)",
  },
};
