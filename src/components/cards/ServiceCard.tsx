import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import type { ServiceItem } from "@/types/business";
import { useCart } from "@/store/CartContext";

/** Small white badge with a nude border (New / Sale / Sold out), top-left of the image. */
function Badge({ children, compact }: { children: string; compact: boolean }) {
  return (
    <span
      className={`inline-flex border border-accent bg-background font-medium uppercase tracking-[0.12em] text-accent-text ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      }`}
    >
      {children}
    </span>
  );
}

export function ServiceCard({
  service,
  compact = false,
  rowCard = false,
}: {
  service: ServiceItem;
  compact?: boolean;
  /** Homepage swipe rows: smaller image, name, price and button on phones only. */
  rowCard?: boolean;
}) {
  // Phone-only sizing for homepage rows. Desktop and the shop grid keep their normal sizes.
  const rowImage = rowCard ? "max-sm:aspect-[4/5]" : "";
  const rowAddButton = rowCard ? "max-sm:h-11 max-sm:w-11" : "";
  const rowBody = rowCard ? "max-sm:px-3 max-sm:pt-3" : "";
  const rowName = rowCard ? "max-sm:mt-1.5 max-sm:text-[16px]" : "";
  const rowPrice = rowCard ? "max-sm:mt-2 max-sm:text-xs" : "";
  const rowPill = rowCard ? "max-sm:px-2.5 max-sm:py-0.5" : "";
  const rowFooter = rowCard ? "max-sm:px-3 max-sm:pb-3 max-sm:pt-3" : "";
  const rowBuy = rowCard ? "max-sm:py-3.5 max-sm:text-[12px]" : "";
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const soldOut = service.inStock === false;
  const hasSizes = (service.sizes?.length ?? 0) > 0;
  const hasShades = (service.shades?.length ?? 0) > 0;
  // Sizes or shades must be chosen first, so these go to the product page.
  const hasOptions = hasSizes || hasShades;
  const productPath = `/shop/${service.slug || service.id}`;
  const secondImage = service.galleryImages?.[0];

  const handleAddToCart = () => {
    // Products with sizes need a size chosen first, so go to the product page.
    if (hasOptions) {
      navigate(productPath);
      return;
    }
    addItem(service.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (hasOptions) {
      navigate(productPath);
      return;
    }
    addItem(service.id);
    navigate("/checkout");
  };

  return (
    <article
      className={`flex h-full flex-col bg-background text-center transition-transform duration-300 hover:-translate-y-1 ${
        soldOut ? "opacity-60" : ""
      }`}
    >
      <Link to={productPath} className="group flex flex-1 flex-col">
        <div className="relative bg-placeholder">
          <img
            src={service.image}
            alt={service.name}
            loading="lazy"
            className="aspect-[3/4] w-full object-cover  transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {/* Desktop only: crossfade to the second image on hover. */}
          {secondImage ? (
            <img
              src={secondImage.image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-opacity duration-500 md:block md:group-hover:opacity-100"
            />
          ) : null}
          {/* Thin white inset outline, 12px inside the image edge. */}
          <div
            className="pointer-events-none absolute inset-3 border border-background"
            aria-hidden="true"
          />
          {service.onSale || service.newArrival || soldOut ? (
            <div className="absolute left-4 top-4 flex flex-col items-start gap-1.5">
              {soldOut ? <Badge compact={compact}>Sold out</Badge> : null}
              {service.onSale ? <Badge compact={compact}>Sale</Badge> : null}
              {service.newArrival ? <Badge compact={compact}>New</Badge> : null}
            </div>
          ) : null}
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              handleAddToCart();
            }}
            disabled={soldOut}
            aria-label={
              soldOut
                ? `${service.name} is sold out`
                : `Add ${service.name} to cart`
            }
            className={`absolute right-4 top-4 inline-flex items-center justify-center border transition-colors duration-200 disabled:cursor-not-allowed ${
              compact ? "h-9 w-9" : `h-10 w-10 ${rowAddButton}`
            } ${
              added
                ? "border-primary bg-primary text-primary-foreground"
                : "border-accent bg-background text-foreground hover:bg-primary hover:text-primary-foreground"
            }`}
          >
            {added ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <div
          className={`flex flex-1 flex-col items-center ${compact ? "px-3 pt-4" : "px-4 pt-5 sm:px-5"} ${rowBody}`}
        >
          {service.category ? (
            <p className="eyebrow hidden sm:block">{service.category}</p>
          ) : null}
          <h3
            className={`font-heading font-semibold leading-tight text-foreground ${
              compact ? "text-lg sm:text-xl" : "mt-2 text-xl sm:text-[1.5rem]"
            } ${rowName}`}
          >
            {service.name}
          </h3>
          <div
            className={`mt-3 flex flex-wrap items-center justify-center gap-3 ${compact ? "text-xs" : "text-[13px]"} ${rowPrice}`}
          >
            {service.onSale && service.originalPrice ? (
              <span className="text-muted-foreground line-through">
                {service.originalPrice}
              </span>
            ) : null}
            <span className={`inline-flex rounded-full border border-accent px-3 py-1 font-semibold text-foreground ${rowPill}`}>
              {service.price}
            </span>
          </div>
        </div>
      </Link>

      <div className={`${compact ? "px-3 pb-4 pt-4" : "px-4 pb-5 pt-5 sm:px-5"} ${rowFooter}`}>
        <button
          type="button"
          onClick={handleBuyNow}
          disabled={soldOut}
          className={`w-full cursor-pointer bg-primary px-4 py-3 text-[13px] ${rowBuy} font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors duration-200 hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-accent disabled:text-foreground`}
        >
          {soldOut ? "Sold out" : "Buy Now"}
        </button>
      </div>
    </article>
  );
}
