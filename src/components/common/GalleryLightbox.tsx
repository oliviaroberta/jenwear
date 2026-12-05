import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/types/business";
import { VideoPlayer } from "./VideoPlayer";

type GalleryLightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

const FOCUSABLE = "a[href], button:not([disabled]), video[controls]";
const SWIPE_THRESHOLD = 50;

/** Full-screen viewer for Client Cam items: arrows, keyboard, swipe, focus trap, Esc to close. */
export function GalleryLightbox({
  items,
  index,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const open = index !== null;
  const item = index !== null ? items[index] : undefined;

  // Move focus into the viewer on open, and back to the opener on close.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
      opener?.focus?.();
    };
  }, [open]);

  // Keyboard: Esc closes, arrows step through, Tab stays inside the viewer.
  useEffect(() => {
    if (!open || index === null || items.length === 0) return;

    const next = () => onNavigate((index + 1) % items.length);
    const previous = () => onNavigate((index - 1 + items.length) % items.length);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();

      if (event.key === "Tab") {
        const focusables = Array.from(
          dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [],
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, index, items.length, onClose, onNavigate]);

  if (!open || index === null || !item) return null;

  const next = () => onNavigate((index + 1) % items.length);
  const previous = () => onNavigate((index - 1 + items.length) % items.length);

  const shopPath = item.productSlug || item.productId;
  const handle = item.instagramHandle;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Client Cam viewer"
      className="fixed inset-0 z-50 flex flex-col bg-foreground/95 animate-in fade-in duration-200"
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        const touch = event.changedTouches[0];
        touchStart.current = null;
        if (!start || !touch) return;
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) next();
          else previous();
        }
      }}
    >
      <div className="flex items-center justify-between px-4 py-4 sm:px-8">
        <span className="text-xs tracking-[0.2em] text-background/80">
          {index + 1} / {items.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close Client Cam viewer"
          className="inline-flex h-11 w-11 items-center justify-center border border-background/40 text-background transition-colors hover:bg-background/10"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-14 sm:px-24">
        {items.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={previous}
              className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-background/40 text-background transition-colors hover:bg-background/10 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={next}
              className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-background/40 text-background transition-colors hover:bg-background/10 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        ) : null}

        {item.mediaType === "Video" && item.video ? (
          <VideoPlayer
            video={item.video}
            className="w-full max-w-3xl border-none bg-transparent shadow-none"
            videoClassName="max-h-[70dvh] object-contain"
          />
        ) : item.image ? (
          <img
            src={item.image}
            alt={item.alt}
            className="max-h-[70dvh] w-auto max-w-full object-contain"
          />
        ) : null}
      </div>

      <div className="flex flex-col items-center gap-4 px-4 pb-8 pt-5 text-center sm:px-8">
        {item.customerName || handle ? (
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-background">
            {item.customerName ? <span>{item.customerName}</span> : null}
            {handle ? (
              <a
                href={`https://instagram.com/${handle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >
                @{handle}
              </a>
            ) : null}
          </div>
        ) : null}

        {item.caption ? (
          <p className="max-w-xl text-sm leading-relaxed text-background/90">
            {item.caption}
          </p>
        ) : null}

        {shopPath ? (
          <Link
            to={`/shop/${shopPath}`}
            onClick={onClose}
            className="inline-flex bg-background px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-secondary"
          >
            Shop this look
          </Link>
        ) : null}
      </div>
    </div>
  );
}
