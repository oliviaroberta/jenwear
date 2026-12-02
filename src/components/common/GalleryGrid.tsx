import { useState } from "react";
import type { GalleryItem } from "@/types/business";
import { EmptyState } from "./EmptyState";
import { GalleryLightbox } from "./GalleryLightbox";
import { cn } from "@/lib/utils";

const spanByOrientation: Record<
  NonNullable<GalleryItem["orientation"]>,
  string
> = {
  portrait: "sm:row-span-2 aspect-[2/3]",
  landscape: "sm:col-span-2 aspect-[7/4]",
  square: "aspect-square",
};

export function GalleryGrid({
  items,
  editorial = true,
}: {
  items: GalleryItem[];
  editorial?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (items.length === 0) {
    return (
      <EmptyState
        title="No images yet"
        description="Portfolio images will appear here soon."
      />
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {items.map((item, index) => (
          <li
            key={item.id}
            className={cn(
              "overflow-hidden rounded-image border border-border bg-surface",
              editorial
                ? spanByOrientation[item.orientation ?? "square"]
                : "aspect-[4/5]",
            )}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View larger image: ${item.alt}`}
              className="group block h-full w-full"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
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
