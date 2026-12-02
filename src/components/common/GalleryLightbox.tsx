import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/types/business";
import { VideoPlayer } from "./VideoPlayer";

type GalleryLightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function GalleryLightbox({
  items,
  index,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  useEffect(() => {
    if (!open || index === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (event.key === "ArrowLeft")
        onNavigate((index - 1 + items.length) % items.length);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, index, items.length, onClose, onNavigate]);

  if (!open || index === null) return null;
  const item = items[index];
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gallery viewer"
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 p-4 animate-in fade-in duration-200"
    >
      <button
        type="button"
        aria-label="Close gallery viewer"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
        tabIndex={-1}
      />

      <div className="relative z-10 flex max-h-full w-full max-w-4xl flex-col items-center gap-4">
        {item.mediaType === "Video" && item.video ? (
          <VideoPlayer
            video={item.video}
            className="w-full max-w-3xl border-none bg-transparent shadow-none"
            videoClassName="max-h-[75dvh] object-contain"
          />
        ) : item.image ? (
          <img
            src={item.image}
            alt={item.alt}
            className="max-h-[75dvh] w-auto max-w-full rounded-image object-contain"
          />
        ) : null}

        <div className="max-w-2xl text-center text-sm text-background/85">
          <p>{item.caption || item.alt}</p>
          {item.customerName ? (
            <p className="mt-2 text-xs tracking-[0.16em] text-background/70">
              {item.customerName}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous item"
            onClick={() =>
              onNavigate((index - 1 + items.length) % items.length)
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-background/30 text-background transition-colors hover:bg-background/10"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="text-xs tracking-[0.2em] text-background/70">
            {index + 1} / {items.length}
          </span>
          <button
            type="button"
            aria-label="Next item"
            onClick={() => onNavigate((index + 1) % items.length)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-background/30 text-background transition-colors hover:bg-background/10"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close gallery viewer"
        className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-button border border-background/30 text-background transition-colors hover:bg-background/10 sm:right-8 sm:top-8"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
