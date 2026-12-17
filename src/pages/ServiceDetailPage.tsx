import { AlertCircle, CheckCircle2, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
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
              <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
                <img
                  src={activeMedia.image}
                  alt={activeMedia.alt}
                  className="block h-auto max-h-[70vh] w-full object-contain"
                />
              </div>
            ) : null}

            {mediaItems.length > 1 ? (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {mediaItems.map((item, index) => {
                  const active = item.id === activeMedia?.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveMediaId(item.id)}
                      aria-label={`Show image ${index + 1} for ${service.name}`}
                      className={`overflow-hidden rounded-card border transition-all duration-200 ${
                        active
                          ? "border-primary shadow-card"
                          : "border-border bg-surface hover:border-primary/60"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="aspect-square w-full bg-surface object-contain"
                      />
                    </button>
                  );
                })}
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

            <div className="mt-5 rounded-card border border-border bg-surface p-4 shadow-card">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {businessContent.copy.product.qualityTitle}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {businessContent.copy.product.qualityText}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {businessContent.copy.product.checkoutTitle}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {businessContent.copy.product.checkoutText}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {businessContent.copy.product.helpTitle}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {businessContent.copy.product.helpText}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-border">
          <div className="container-page section-space">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Related Products</p>
                <h2 className="mt-3 text-3xl text-foreground sm:text-4xl">
                  More from {service.category}
                </h2>
              </div>
              <TextLink
                to={`/shop?category=${encodeURIComponent(service.category || "")}`}
              >
                See more
              </TextLink>
            </div>
            <ul className="mt-6 sm:mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => (
                <li key={item.id} className="h-full">
                  <ServiceCard service={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
