import { theme } from "@/business";

/**
 * Turns the central theme object into CSS variables consumed by Tailwind
 * utilities (bg-background, text-primary, font-heading, rounded-card, ...).
 * Changing src/business/theme.ts restyles the entire website.
 */
export function buildThemeCss(): string {
  const { colors, fonts, radius, shadows, spacing } = theme;

  return `:root{
  --background:${colors.background};
  --nav-background:${colors.navBackground};
  --nav-border:${colors.navBorder};
  --foreground:${colors.text};
  --surface:${colors.surface};
  --primary:${colors.primary};
  --primary-foreground:${colors.primaryForeground};
  --primary-hover:${colors.primaryHover};
  --secondary:${colors.secondary};
  --nude:${colors.nude};
  --placeholder:${colors.placeholder};
  --secondary-foreground:${colors.text};
  --accent:${colors.accent};
  --accent-foreground:${colors.text};
  --accent-text:${colors.accentText};
  --muted:${colors.secondary};
  --muted-foreground:${colors.mutedText};
  --border:${colors.border};
  --input:${colors.input};
  --ring:${colors.ring};
  --card:${colors.surface};
  --card-foreground:${colors.text};
  --popover:${colors.surface};
  --popover-foreground:${colors.text};
  --hairline:${colors.hairline};
  --footer:${colors.footer};
  --footer-foreground:${colors.footerForeground};
  --footer-muted:${colors.footerMuted};
  --footer-text:${colors.footerText};
  --footer-subtle:${colors.footerSubtle};
  --footer-divider:${colors.footerDivider};
  --destructive:${colors.destructive};
  --destructive-foreground:${colors.primaryForeground};
  --success:${colors.success};
  --success-foreground:${colors.primaryForeground};
  --brand-font-heading:${fonts.heading};
  --brand-font-body:${fonts.body};
  --brand-radius-button:${radius.button};
  --brand-radius-card:${radius.card};
  --brand-radius-image:${radius.image};
  --brand-shadow-card:${shadows.card};
  --brand-shadow-hover:${shadows.hover};
  --section-space:${spacing.sectionDesktop}px;
}
@media (max-width:1024px){:root{--section-space:${spacing.sectionTablet}px}}
@media (max-width:640px){:root{--section-space:${spacing.sectionPhone}px}}`;
}
