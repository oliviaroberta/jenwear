import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { GalleryGrid } from "@/components/common/GalleryGrid";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { InstagramIcon } from "@/components/common/SocialIcons";
import { businessContent } from "@/business";
import { fetchGalleryItems } from "@/lib/sanity/gallery";
import { whatsappLink } from "@/lib/whatsapp";
import { useSiteContent } from "@/store/SiteContentContext";
import type { GalleryItem } from "@/types/business";

/** Placeholder masonry tiles while the photos load. Varied heights, #F6F4F1, no spinner. */
const SKELETON_HEIGHTS = [260, 340, 220, 300, 280, 360, 240, 320];

function isReal(value?: string | null): value is string {
  return Boolean(value && value.trim() && !value.includes("TODO"));
}

/** Client Cam: photos and short videos of customers wearing Jenwear. */
export function GalleryPage() {
  const { config } = useSiteContent();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const copy = businessContent.copy.clientCam;

  useEffect(() => {
    let active = true;

    const load = async () => {
      setIsLoading(true);
      const nextItems = await fetchGalleryItems();
      if (!active) return;
      setItems(nextItems);
      setIsLoading(false);
    };

    void load();

    return () => {
      active = false;
    };
  }, []);

  // No Client Cam yet: the page is hidden, so an old link goes to the shop.
  if (!isLoading && items.length === 0) return <Navigate to="/" replace />;

  const instagramUrl = isReal(config.socialLinks.instagram)
    ? config.socialLinks.instagram
    : "";
  const whatsappUrl = isReal(config.whatsapp)
    ? whatsappLink(config.whatsappMessage, config.whatsapp)
    : "";

  return (
    <>
      <header className="bg-background pt-12 sm:pt-14">
        <div className="container-page text-center">
          <div className="flex items-center gap-6 sm:gap-8">
            <span className="h-px flex-1 bg-accent" aria-hidden="true" />
            <h1 className="font-heading text-[2.5rem] font-semibold leading-none text-foreground sm:text-[3rem]">
              {copy.heading}
            </h1>
            <span className="h-px flex-1 bg-accent" aria-hidden="true" />
          </div>
          <p className="mt-5 text-base text-muted-foreground">{copy.tagline}</p>
        </div>
      </header>

      <section className="container-page pt-6 sm:pt-8">
        {isLoading ? (
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4" aria-busy="true">
            {SKELETON_HEIGHTS.map((height, index) => (
              <div
                key={index}
                className="mb-4 break-inside-avoid bg-placeholder"
                style={{ height }}
                aria-hidden="true"
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="mx-auto max-w-md py-16 text-center">
            <h2 className="font-heading text-[2rem] font-semibold text-foreground">
              {copy.emptyTitle}
            </h2>
            {instagramUrl ? (
              <div className="mt-8">
                <PrimaryButton href={instagramUrl}>
                  <InstagramIcon className="h-4 w-4" />
                  Instagram
                </PrimaryButton>
              </div>
            ) : null}
          </div>
        ) : (
          <GalleryGrid items={items} />
        )}
      </section>

      <section className="container-page section-space">
        <div className="flex flex-col items-start justify-between gap-8 border border-accent bg-background p-8 sm:p-10 md:flex-row md:items-center lg:p-12">
          <div className="max-w-xl">
            <h2 className="font-heading text-[2rem] font-semibold leading-tight text-foreground sm:text-[2.25rem]">
              {copy.ctaHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {copy.ctaText}
            </p>
          </div>
          {instagramUrl || whatsappUrl ? (
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              {instagramUrl ? (
                <SecondaryButton href={instagramUrl}>
                  <InstagramIcon className="h-4 w-4" />
                  Instagram
                </SecondaryButton>
              ) : null}
              {whatsappUrl ? (
                <PrimaryButton href={whatsappUrl}>
                  WhatsApp
                </PrimaryButton>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
