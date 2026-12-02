import type { ThemeConfig } from "@/types/business";

/**
 * Brand theme values injected as CSS variables (see src/lib/theme-css.ts).
 *
 * TODO: Jenwear brand colours. The values below are a neutral grey placeholder.
 * TODO: Jenwear brand fonts. System fonts are used until the brand fonts are chosen.
 */
export const theme: ThemeConfig = {
  colors: {
    primary: "#6B6B6B",
    primaryForeground: "#FFFFFF",
    secondary: "#EDEDED",
    accent: "#4A4A4A",
    background: "#FAFAFA",
    surface: "#FFFFFF",
    text: "#1A1A1A",
    mutedText: "#555555",
    border: "#DCDCDC",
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
    card: "0 18px 44px rgba(0, 0, 0, 0.08)",
    hover: "0 22px 56px rgba(0, 0, 0, 0.14)",
  },
};
