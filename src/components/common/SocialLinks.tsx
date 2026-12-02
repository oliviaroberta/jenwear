import { Facebook, Instagram, Music2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSiteContent } from "@/store/SiteContentContext";

export function SocialLinks({ className }: { className?: string }) {
  const { config } = useSiteContent();
  const { socialLinks } = config;
  const items = [
    {
      key: "instagram",
      label: "Instagram",
      href: socialLinks.instagram,
      Icon: Instagram,
    },
    { key: "tiktok", label: "TikTok", href: socialLinks.tiktok, Icon: Music2 },
    {
      key: "facebook",
      label: "Facebook",
      href: socialLinks.facebook,
      Icon: Facebook,
    },
  ].filter((item) => Boolean(item.href));

  if (items.length === 0) return null;

  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {items.map(({ key, label, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${config.businessName} on ${label}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-button border border-border bg-surface/90 text-foreground shadow-card/30 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-card"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
