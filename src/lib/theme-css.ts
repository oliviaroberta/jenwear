import { theme } from "@/business";

/**
 * Turns the central theme object into CSS variables consumed by Tailwind
 * utilities (bg-background, text-primary, font-heading, rounded-card, ...).
 * Changing src/business/theme.ts restyles the entire website.
 */
export function buildThemeCss(): string {
  const { colors, fonts, radius, shadows } = theme;

  return `:root{
  --background:${colors.background};
  --foreground:${colors.text};
  --surface:${colors.surface};
  --primary:${colors.primary};
  --primary-foreground:${colors.primaryForeground};
  --secondary:${colors.secondary};
  --secondary-foreground:${colors.text};
  --accent:${colors.accent};
  --accent-foreground:${colors.primaryForeground};
  --muted:${colors.secondary};
  --muted-foreground:${colors.mutedText};
  --border:${colors.border};
  --input:${colors.border};
  --ring:${colors.accent};
  --card:${colors.surface};
  --card-foreground:${colors.text};
  --popover:${colors.surface};
  --popover-foreground:${colors.text};
  --destructive:#9B2C2C;
  --destructive-foreground:${colors.primaryForeground};
  --brand-font-heading:${fonts.heading};
  --brand-font-body:${fonts.body};
  --brand-radius-button:${radius.button};
  --brand-radius-card:${radius.card};
  --brand-radius-image:${radius.image};
  --brand-shadow-card:${shadows.card};
  --brand-shadow-hover:${shadows.hover};
}`;
}
