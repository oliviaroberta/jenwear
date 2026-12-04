import type { ThemeConfig } from "@/types/business";

/**
 * Brand theme values injected as CSS variables (see src/lib/theme-css.ts).
 *
 * Mostly black and white, with warm nude and cream accents. Contrast ratios are
 * listed beside each colour (WCAG 2.x).
 *
 * TODO: Jenwear brand fonts. System fonts are used until the brand fonts are chosen.
 */
export const theme: ThemeConfig = {
  colors: {
    // Page background: white everywhere except the chosen cream sections. Text on it: 18.9:1.
    background: "#FFFFFF",
    // Cards and info panels: white with a thin warm border.
    surface: "#FFFFFF",
    // Cream: one or two home sections and one About section only. Text on it: 16.5:1.
    secondary: "#F5EFE6",
    // Nude: image placeholders, hero image panel, product image backgrounds. Text on it: 14.0:1.
    nude: "#E8DCCB",

    // Main text, and primary buttons. White text on primary: 18.9:1.
    text: "#111111",
    primary: "#111111",
    primaryForeground: "#FFFFFF",
    // Primary button hover. White text on it: 12.6:1.
    primaryHover: "#333333",

    // Secondary text. 6.8:1 on white, 5.9:1 on cream, 5.0:1 on nude.
    mutedText: "#625A50",

    // Camel: decorative only. Active nav underline, small dividers, small icons.
    // Not used for text. 3.3:1 on white, so it also works as the focus ring.
    accent: "#A8876A",
    // Deep caramel: eyebrow labels and links. 5.8:1 on white, 5.1:1 on cream.
    accentText: "#7D5F45",

    // Dividers and card borders. Decorative. 1.35:1 on white, as specified.
    border: "#E6DCCF",
    // Form field borders. Darker than the divider colour so fields can be seen:
    // 3.8:1 on white (WCAG 1.4.11 needs 3:1 for field boundaries).
    input: "#8C8176",
    // Focus rings: camel, 3.3:1 on white.
    ring: "#A8876A",

    // Footer: black with white text. Muted footer text: 9.3:1.
    footer: "#111111",
    footerForeground: "#FFFFFF",
    footerMuted: "#BFB5A8",

    // Error text. 7.6:1 on white.
    destructive: "#9B2C1F",
    // Success text. 6.2:1 on white.
    success: "#3F6B3A",
  },

  fonts: {
    heading: "Georgia, 'Times New Roman', serif",
    body: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  },

  radius: {
    button: "999px",
    card: "1rem",
    image: "1rem",
  },

  shadows: {
    // Very soft, slightly warm.
    card: "0 18px 44px rgba(17, 17, 17, 0.06)",
    hover: "0 22px 56px rgba(17, 17, 17, 0.10)",
  },
};
