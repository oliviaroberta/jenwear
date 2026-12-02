import { useSiteContent } from "@/store/SiteContentContext";

export function AnnouncementBar() {
  const { content } = useSiteContent();

  if (!content.announcement) return null;

  return (
    <div className="bg-primary text-primary-foreground">
      <p className="container-page py-2.5 text-center text-[0.7rem] tracking-[0.18em] uppercase sm:text-xs">
        {content.announcement}
      </p>
    </div>
  );
}
