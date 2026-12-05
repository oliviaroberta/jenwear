import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { TextLink } from "@/components/common/Buttons";
import { FadeIn } from "@/components/common/FadeIn";
import { SectionHeading } from "@/components/common/SectionHeading";
import { fetchGalleryItems } from "@/lib/sanity/gallery";
import type { GalleryItem } from "@/types/business";

/** Up to six featured Client Cam items in one row (swipe on phones). Hidden when none are featured. */
export function ClientCamStripSection() {
  const [items, setItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const all = await fetchGalleryItems();
      if (!active) return;
      setItems(all.filter((item) => item.featured === true).slice(0, 6));
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="bg-background py-14 sm:py-20 lg:py-24">
      <div className="container-page">
        <FadeIn>
          <SectionHeading title="Client Cam" />
          <div className="mt-6 flex justify-center">
            <TextLink to="/client-cam">See more</TextLink>
          </div>
        </FadeIn>
        <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-6">
          {items.map((item) => (
            <li key={item.id} className="min-w-[60%] snap-start sm:min-w-0">
              <Link to="/client-cam" className="group block overflow-hidden bg-placeholder">
                {item.mediaType === "Video" && item.video?.posterImage ? (
                  <img
                    src={item.video.posterImage}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : item.image ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
