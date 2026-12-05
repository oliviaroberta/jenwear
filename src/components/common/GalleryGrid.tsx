import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { GalleryItem } from "@/types/business";
import { GalleryLightbox } from "./GalleryLightbox";

/** Video without a poster frame: show its first frame, muted, so it still reads as a photo tile. */
function VideoFrame({ src, label }: { src: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  return (
    <video
      ref={videoRef}
      src={src}
      aria-label={label}
      muted
      playsInline
      preload="metadata"
      className="block h-auto w-full"
    />
  );
}

/**
 * Masonry grid of Client Cam items. Photos keep their natural shape, videos show a poster with a play icon.
 * Desktop hover: a light darken and the customer name and handle in white at the bottom.
 */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {items.map((item, index) => {
          const isVideo = item.mediaType === "Video" && Boolean(item.video?.url);
          const poster = item.video?.posterImage;
          const caption = item.customerName || item.title;
          return (
            <li key={item.id} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${isVideo ? "Play" : "View"} ${item.alt}`}
                className="group relative block w-full min-h-40 overflow-hidden bg-placeholder text-left"
              >
                {isVideo && !poster && item.video?.url ? (
                  <VideoFrame src={item.video.url} label={item.alt} />
                ) : (
                  <img
                    src={isVideo ? poster : item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                )}

                {isVideo ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-foreground/40 text-background"
                  >
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                ) : null}

                {/* Desktop hover: darken, then the name and handle in white at the bottom. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden bg-foreground/0 transition-colors duration-300 md:block md:group-hover:bg-foreground/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 hidden flex-col gap-1 bg-gradient-to-t from-foreground/70 to-transparent px-4 pb-4 pt-12 text-left text-background opacity-0 transition-opacity duration-300 md:flex md:group-hover:opacity-100"
                >
                  <span className="text-sm font-medium">{caption}</span>
                  {item.instagramHandle ? (
                    <span className="text-xs tracking-[0.08em] text-background/90">
                      @{item.instagramHandle}
                    </span>
                  ) : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <GalleryLightbox
        items={items}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
