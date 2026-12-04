import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import type { ServiceItem } from "@/types/business";
import { useCart } from "@/store/CartContext";

export function ServiceCard({
  service,
  compact = false,
}: {
  service: ServiceItem;
  compact?: boolean;
}) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(service.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addItem(service.id);
    navigate("/checkout");
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hover">
      <Link
        to={`/services/${service.id}`}
        className="group flex flex-1 flex-col text-left"
      >
        <div className="relative">
          <img
            src={service.image}
            alt={service.name}
            loading="lazy"
            className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
              compact ? "aspect-[4/3.25]" : "aspect-[4/2.7]"
            }`}
          />
          {service.onSale || service.newArrival ? (
            <div className="absolute left-3 top-3 flex flex-col gap-1.5">
              {service.onSale ? (
                <span
                  className={`inline-flex rounded-full bg-foreground font-semibold uppercase tracking-[0.18em] text-primary-foreground ${
                    compact
                      ? "px-2.5 py-0.5 text-[0.55rem]"
                      : "px-3 py-1 text-[0.65rem]"
                  }`}
                >
                  Sale
                </span>
              ) : null}
              {service.newArrival ? (
                <span
                  className={`inline-flex rounded-full border border-foreground bg-background font-semibold uppercase tracking-[0.18em] text-foreground ${
                    compact
                      ? "px-2.5 py-0.5 text-[0.55rem]"
                      : "px-3 py-1 text-[0.65rem]"
                  }`}
                >
                  New
                </span>
              ) : null}
            </div>
          ) : null}
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              handleAddToCart();
            }}
            aria-label={`Add ${service.name} to cart`}
            className={`absolute right-3 top-3 inline-flex items-center justify-center rounded-full border shadow-card transition-all duration-200 active:scale-95 ${
              compact ? "h-9 w-9" : "h-10 w-10"
            } ${
              added
                ? "border-primary bg-primary text-primary-foreground shadow-hover"
                : "border-border bg-surface/92 text-foreground hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-hover"
            }`}
          >
            {added ? (
              <Check
                className={`${compact ? "h-3.5 w-3.5" : "h-4 w-4"}`}
                aria-hidden="true"
              />
            ) : (
              <ShoppingBag
                className={`${compact ? "h-3.5 w-3.5" : "h-4 w-4"}`}
                aria-hidden="true"
              />
            )}
          </button>
        </div>
        <div
          className={`flex flex-1 flex-col ${compact ? "p-3.5 sm:p-4" : "p-4 sm:p-5"}`}
        >
          {service.category ? (
            <p className="eyebrow hidden sm:block">{service.category}</p>
          ) : null}
          <h3
            className={`mt-1 truncate leading-tight text-foreground ${compact ? "text-sm sm:text-base" : "text-base sm:mt-2 sm:text-xl"}`}
          >
            {service.name}
          </h3>
          <div
            className={`mt-2 flex items-center gap-2 ${compact ? "text-[0.72rem] sm:text-xs" : "text-xs sm:text-sm"}`}
          >
            {service.onSale && service.originalPrice ? (
              <span className="font-medium text-muted-foreground line-through">
                {service.originalPrice}
              </span>
            ) : null}
            <span className="font-semibold text-primary sm:font-medium">
              {service.price}
            </span>
          </div>
        </div>
      </Link>

      <div
        className={
          compact
            ? "px-3.5 pb-3.5 sm:px-4 sm:pb-4"
            : "px-4 pb-4 sm:px-5 sm:pb-5"
        }
      >
        <button
          type="button"
          onClick={handleBuyNow}
          className={`w-full cursor-pointer rounded-button border border-primary bg-primary/12 font-semibold text-foreground shadow-card/40 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:bg-primary hover:text-primary-foreground hover:shadow-hover ${
            compact ? "px-3 py-2 text-xs sm:text-sm" : "px-4 py-2.5 text-sm"
          }`}
        >
          Buy Now
        </button>
      </div>
    </article>
  );
}
