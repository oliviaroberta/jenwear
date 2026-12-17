import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ServiceCard } from "@/components/cards/ServiceCard";
import {
  PrimaryButton,
  SecondaryButton,
  TextLink,
} from "@/components/common/Buttons";
import { QuantitySelector } from "@/components/common/QuantitySelector";
import { businessContent } from "@/business";
import { whatsappLink } from "@/lib/whatsapp";
import { useCart } from "@/store/CartContext";
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";
import { WishlistHeart } from "@/components/common/WishlistHeart";

type MediaItem = {
  id: string;
  image: string;
  alt: string;
};

export function ServiceDetailPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { products } = useStorefrontData();
  const { config } = useSiteContent();
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [selectedShade, setSelectedShade] = useState<string | undefined>(undefined);
  const [activeMediaId, setActiveMediaId] = useState<string>("primary-image");

  // The URL uses the Sanity slug. The ID is accepted too, for older links.
  const service = products.find(
    (item) => item.slug === serviceId || item.id === serviceId,
  );
  const related = useMemo(
    () =>
      products
        .filter(
          (item) =>
            item.id !== service?.id && item.category === service?.category,
        )
        .slice(0, 3),
    [products, service],
  );

  const mediaItems = useMemo<MediaItem[]>(() => {
    if (!service) return [];

    return [
      {
        id: "primary-image",
        image: service.image,
        alt: service.imageAlt,
      },
      ...service.galleryImages.map((galleryImage, index) => ({
        id: `gallery-image-${index}`,
        image: galleryImage.image,
        alt: galleryImage.alt,
      })),
    ];
  }, [service]);

  const activeMedia =
    mediaItems.find((item) => item.id === activeMediaId) || mediaItems[0];
  const swipeStartX = useRef<number | null>(null);
  /** Moves to the next (1) or previous (-1) photo, wrapping around at the ends. */
  const showMedia = (step: number) => {
    if (mediaItems.length < 2) return;
    const current = Math.max(0, mediaItems.findIndex((item) => item.id === activeMedia?.id));
    const target = mediaItems[(current + step + mediaItems.length) % mediaItems.length];
    if (target) setActiveMediaId(target.id);
  };

  const sizes = service?.sizes ?? [];
  const hasSizes = sizes.length > 0;
  const soldOut = service?.inStock === false;
  const shades = service?.shades ?? [];
  const hasShades = shades.length > 0;
  const needsSize = hasSizes && !selectedSize;
  const needsShade = hasShades && !selectedShade;
  const canBuy = !soldOut && !needsSize && !needsShade;
  const hasWhatsApp = Boolean(config.whatsapp) && !config.whatsapp.startsWith("TODO");

  useEffect(() => {
    setAdded(false);
  }, [quantity, service?.id, selectedSize, selectedShade]);

  useEffect(() => {
    setSelectedSize(undefined);
    setSelectedShade(undefined);
    setQuantity(1);
  }, [service?.id]);

  useEffect(() => {
    setActiveMediaId(mediaItems[0]?.id || "primary-image");
  }, [mediaItems]);

  if (!service) {
    return <Navigate to="/shop" replace />;
  }

  const handleAddToCart = () => {
    if (!canBuy) return;
    addItem(service.id, quantity, selectedSize, selectedShade);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (!canBuy) return;
    addItem(service.id, quantity, selectedSize, selectedShade);
    navigate("/checkout");
  };

  return (
    <>
      <section className="container-page pt-6 sm:pt-8">
        <div className="mb-5">
          <TextLink to="/shop">Back to Shop</TextLink>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.82fr_1fr] lg:items-start lg:gap-8">
          <div className="mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[320px]">
            {activeMedia ? (
              <div
                className="relative overflow-hidden rounded-card border border-border bg-surface shadow-card"
                onTouchStart={(event) => {
                  const touch = event.touches[0];
                  swipeStartX.current = touch ? touch.clientX : null;
                }}
                onTouchEnd={(event) => {
                  const touch = event.changedTouches[0];
                  if (swipeStartX.current === null || !touch) return;
                  const distance = touch.clientX - swipeStartX.current;
                  swipeStartX.current = null;
                  if (Math.abs(distance) > 40) showMedia(distance < 0 ? 1 : -1);
                }}
              >
                <img
                  src={activeMedia.image}
                  alt={activeMedia.alt}
                  className="aspect-[3/4] w-full object-cover"
                />

                {/* More than one photo: arrows to move between them, and small dots showing which one. */}
                {mediaItems.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => showMedia(-1)}
                      aria-label={`Previous photo of ${service.name}`}
                      className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-card transition-colors hover:bg-background"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => showMedia(1)}
                      aria-label={`Next photo of ${service.name}`}
                      className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-card transition-colors hover:bg-background"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5" aria-hidden="true">
                      {mediaItems.map((item) => (
                        <span
                          key={item.id}
                          className={`block h-1.5 rounded-full transition-all duration-200 ${
                            item.id === activeMedia?.id ? "w-4 bg-foreground" : "w-1.5 bg-foreground/35"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="sr-only" aria-live="polite">
                      Photo {mediaItems.findIndex((item) => item.id === activeMedia?.id) + 1} of {mediaItems.length}
                    </p>
                  </>
                ) : null}
              </div>
            ) : null}
          </div>

          <div>
            <div className="flex items-start justify-between gap-3">
              <p className="eyebrow">{service.category}</p>
              <WishlistHeart
                productId={service.id}
                productName={service.name}
                className="-mt-2 border border-hairline shadow-none"
              />
            </div>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-3xl leading-tight text-foreground sm:text-4xl">
                {service.name}
              </h2>
              <div className="text-right">
                {service.onSale && service.originalPrice ? (
                  <p className="text-xs font-medium text-muted-foreground line-through sm:text-sm">
                    {service.originalPrice}
                  </p>
                ) : null}
                <p className="text-lg font-semibold text-primary sm:text-xl">
                  {service.price}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {service.description}
            </p>

            {hasSizes ? (
              <div className="mt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                    Size
                  </p>
                  {selectedSize ? (
                    <p className="text-xs text-muted-foreground">Selected: {selectedSize}</p>
                  ) : null}
                </div>
                <div
                  role="radiogroup"
                  aria-label="Choose a size"
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {sizes.map((entry) => {
                    const selected = entry.size === selectedSize;
                    return (
                      <button
                        key={entry.size}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        disabled={!entry.inStock}
                        onClick={() => setSelectedSize(entry.size)}
                        className={`min-w-[3.25rem] border px-3 py-2.5 text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:text-muted-foreground disabled:line-through ${
                          selected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-input bg-background text-foreground hover:border-primary"
                        }`}
                      >
                        {entry.size}
                      </button>
                    );
                  })}
                </div>
                {needsSize && !soldOut ? (
                  <p className="mt-3 text-xs text-muted-foreground">
                    Choose a size to add this product to your cart.
                  </p>
                ) : null}
              </div>
            ) : null}

            {hasShades ? (
              <div className="mt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                    Shade{selectedShade ? <span className="ml-2 font-normal normal-case tracking-normal text-foreground">{selectedShade}</span> : null}
                  </p>
                </div>
                <div role="radiogroup" aria-label="Choose a shade" className="mt-3 flex flex-wrap gap-2">
                  {shades.map((entry) => {
                    const selected = entry.name === selectedShade;
                    return (
                      <button
                        key={entry.name}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={`${entry.name}${entry.inStock ? "" : " (out of stock)"}`}
                        disabled={!entry.inStock}
                        onClick={() => setSelectedShade(entry.name)}
                        className={`relative inline-flex min-h-11 items-center gap-2 border px-4 text-sm transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                          selected
                            ? "border-foreground bg-foreground text-background"
                            : "border-input bg-background text-foreground hover:border-foreground"
                        }`}
                      >
                        {entry.colour ? (
                          <span
                            aria-hidden="true"
                            className="block h-4 w-4 shrink-0 rounded-full border border-black/15"
                            style={{ backgroundColor: entry.colour }}
                          />
                        ) : null}
                        <span className={entry.inStock ? "" : "line-through"}>{entry.name}</span>
                      </button>
                    );
                  })}
                </div>
                {needsShade && !soldOut ? (
                  <p className="mt-3 text-xs text-muted-foreground">
                    Choose a shade to add this to your cart.
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="mt-5 flex items-center justify-between gap-4 rounded-card border border-border bg-surface p-3.5">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Quantity
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Choose how many you want to add.
                </p>
              </div>
              <QuantitySelector
                value={quantity}
                onDecrease={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
                onIncrease={() =>
                  setQuantity((current) => Math.min(99, current + 1))
                }
                label={service.name}
              />
            </div>

            {soldOut ? (
              <p className="mt-5 text-sm font-semibold text-foreground">This product is sold out.</p>
            ) : null}

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <PrimaryButton
                onClick={handleAddToCart}
                disabled={!canBuy}
                className="w-full disabled:cursor-not-allowed disabled:bg-accent disabled:text-foreground"
              >
                {soldOut ? "Sold out" : added ? "Added to Cart" : "Add to Cart"}
              </PrimaryButton>
              <SecondaryButton
                onClick={handleBuyNow}
                disabled={!canBuy}
                className="w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                Buy Now
              </SecondaryButton>
            </div>

            {hasWhatsApp ? (
              <div className="mt-5">
                <TextLink
                  href={whatsappLink(
                    businessContent.copy.product.orderMessage(service.name, selectedSize, selectedShade),
                    config.whatsapp,
                  )}
                >
                  Order on WhatsApp
                </TextLink>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-border">
          <div className="container-page section-space">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Related Products</p>
                <h2 className="mt-2 text-2xl text-foreground sm:text-3xl">
                  More from {service.category}
                </h2>
              </div>
              <TextLink
                to={`/?category=${encodeURIComponent(service.category || "")}`}
              >
                See more
              </TextLink>
            </div>
            {/* Same slim cards as the shop feed, several to a row. */}
            <ul className="mt-6 grid grid-cols-2 gap-x-2.5 gap-y-5 sm:mt-8 sm:grid-cols-3 md:gap-x-4 lg:grid-cols-5">
              {related.map((item) => (
                <li key={item.id} className="h-full">
                  <ServiceCard service={item} variant="feed" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
