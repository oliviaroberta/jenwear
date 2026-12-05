import { useSiteContent } from "@/store/SiteContentContext";

export function AnnouncementBar() {
  const { content } = useSiteContent();

  if (!content.announcement) return null;

  return (
    <div className="border-b border-accent bg-background">
      <p className="container-page py-2.5 text-center text-xs uppercase tracking-[0.2em] text-accent-text">
        {content.announcement}
      </p>
    </div>
  );
}
