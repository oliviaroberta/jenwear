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
import { useCart } from "@/store/CartContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";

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
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeMediaId, setActiveMediaId] = useState<string>("primary-image");

  const service = products.find((item) => item.id === serviceId);
  const related = useMemo(
    () =>
      products
        .filter(
          (item) =>
            item.id !== serviceId && item.category === service?.category,
        )
        .slice(0, 3),
    [products, service, serviceId],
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

  useEffect(() => {
    setAdded(false);
  }, [quantity, service?.id]);

  useEffect(() => {
    setActiveMediaId(mediaItems[0]?.id || "primary-image");
  }, [mediaItems]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const handleAddToCart = () => {
    addItem(service.id, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addItem(service.id, quantity);
    navigate("/checkout");
  };

  return (
    <>
      <section className="container-page py-8 sm:py-10 lg:py-12">
        <div className="mb-5">
          <TextLink to="/services">Back to Shop</TextLink>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.82fr_1fr] lg:items-start lg:gap-8">
          <div className="mx-auto w-full max-w-md lg:max-w-sm">
            {activeMedia ? (
              <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
                <img
                  src={activeMedia.image}
                  alt={activeMedia.alt}
                  className="aspect-[4/4.4] w-full object-cover"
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
                        className="aspect-square w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div>
            <p className="eyebrow">{service.category}</p>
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

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <PrimaryButton onClick={handleAddToCart} className="w-full">
                {added ? "Added to Cart" : "Add to Cart"}
              </PrimaryButton>
              <SecondaryButton
                onClick={handleBuyNow}
                className="w-full border-primary bg-primary/12 font-semibold shadow-card/40 hover:-translate-y-1 hover:border-accent hover:bg-primary hover:text-primary-foreground hover:shadow-hover"
              >
                Buy Now
              </SecondaryButton>
            </div>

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
        <section className="border-t border-border bg-surface/60">
          <div className="container-page py-16 sm:py-20">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Related Products</p>
                <h2 className="mt-3 text-3xl text-foreground sm:text-4xl">
                  More from {service.category}
                </h2>
              </div>
              <TextLink
                to={`/services?category=${encodeURIComponent(service.category || "")}`}
              >
                See more
              </TextLink>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
