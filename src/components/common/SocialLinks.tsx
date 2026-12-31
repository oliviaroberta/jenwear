import { cn } from "@/lib/utils";
import { useSiteContent } from "@/store/SiteContentContext";
import { SocialIconLink, type SocialKind } from "./SocialIcons";

function isReal(value?: string | null): value is string {
  return Boolean(value && value.trim() && !value.includes("TODO"));
}

/**
 * Instagram, TikTok and Snapchat brand logos, 14px apart. Links that are empty or TODO are hidden.
 * WhatsApp is not shown here: it has its own text link and the floating button.
 */
export function SocialLinks({
  className,
  tone = "dark",
  iconSize,
}: {
  className?: string;
  tone?: "dark" | "light";
  iconSize?: string;
}) {
  const { config } = useSiteContent();
  const items: { kind: SocialKind; href: string }[] = [];

  if (isReal(config.socialLinks.instagram)) {
    items.push({ kind: "instagram", href: config.socialLinks.instagram });
  }
  if (isReal(config.socialLinks.tiktok)) {
    items.push({ kind: "tiktok", href: config.socialLinks.tiktok });
  }
  if (isReal(config.socialLinks.snapchat)) {
    items.push({ kind: "snapchat", href: config.socialLinks.snapchat });
  }

  if (items.length === 0) return null;

  return (
    <ul className={cn("flex items-center gap-[14px]", className)}>
      {items.map(({ kind, href }) => (
        <li key={kind}>
          <SocialIconLink
            kind={kind}
            href={href}
            businessName={config.businessName}
            tone={tone}
            {...(iconSize ? { iconSize } : {})}
          />
        </li>
      ))}
    </ul>
  );
}
