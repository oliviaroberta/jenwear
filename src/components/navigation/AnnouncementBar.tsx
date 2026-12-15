import { useSiteContent } from "@/store/SiteContentContext";

/**
 * Thin bar at the very top of the site.
 * "default": white bar with a nude line, used on every page except the homepage.
 * "overlay": small white text on the homepage hero, with no background of its own.
 */
export function AnnouncementBar({ variant = "default" }: { variant?: "default" | "overlay" }) {
  const { content } = useSiteContent();

  // Hidden when switched off in Sanity, when the text is empty, or while it is still a TODO placeholder.
  if (!content.announcement || content.announcement.startsWith("TODO")) return null;

  if (variant === "overlay") {
    return (
      <div className="bg-transparent">
        <p className="container-page py-2.5 text-center text-[11px] uppercase tracking-[0.2em] text-white">
          {content.announcement}
        </p>
      </div>
    );
  }

  return (
    <div className="border-b border-accent bg-nav-background">
      <p className="container-page py-2.5 text-center text-xs uppercase tracking-[0.2em] text-accent-text">
        {content.announcement}
      </p>
    </div>
  );
}
