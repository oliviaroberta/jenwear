import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Heart, X } from "lucide-react";
import { PrimaryButton } from "@/components/common/Buttons";
import { useStorefrontData } from "@/store/StorefrontDataContext";
import { useWishlist } from "@/store/WishlistContext";

/**
 * Wishlist as a side panel that slides in from the right (like the More menu), on every screen size.
 * Opened from the heart in the top bar. Saved products are kept in this browser only.
 */
export function WishlistPanel() {
  const { ids, remove, panelOpen: open, closePanel: onClose } = useWishlist();
  const { products } = useStorefrontData();
  const location = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const saved = ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  // Close when the page changes (for example after tapping a product).
  useEffect(() => {
    onClose();
  }, [location.pathname, location.search, onClose]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!focusables || focusables.length === 0) return;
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
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div className={open ? "" : "pointer-events-none"} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-foreground/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Wishlist"
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[86%] max-w-sm flex-col bg-nav-background transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-accent px-6 py-5">
          <h2 className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-foreground">
            <Heart className="h-4 w-4" aria-hidden="true" />
            Wishlist{saved.length > 0 ? ` (${saved.length})` : ""}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="inline-flex h-10 w-10 items-center justify-center border border-accent text-foreground transition-colors hover:text-primary-hover"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {saved.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <Heart className="h-10 w-10 text-accent" aria-hidden="true" />
            <p className="mt-4 font-heading text-[1.5rem] font-semibold text-foreground">Nothing saved yet</p>
            <p className="mt-2 text-sm text-muted-foreground">Tap the heart on any product to save it here.</p>
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-accent overflow-y-auto px-6">
            {saved.map((product) => (
              <li key={product.id} className="flex items-center gap-4 py-4">
                <Link to={`/shop/${product.slug || product.id}`} className="flex min-w-0 flex-1 items-center gap-4">
                  <img
                    src={product.image}
                    alt=""
                    className="aspect-[3/4] w-16 shrink-0 bg-placeholder object-cover"
                  />
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-sm text-foreground">{product.name}</span>
                    <span className="mt-1 block text-sm font-semibold text-foreground">{product.price}</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => remove(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="border-t border-accent px-6 py-6">
          <PrimaryButton to="/" fullWidth onClick={onClose}>
            Continue shopping
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
