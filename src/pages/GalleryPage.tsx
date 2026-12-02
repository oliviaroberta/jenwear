import { useEffect, useMemo, useRef, useState } from "react";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { TextLink } from "@/components/common/Buttons";
import { EmptyState } from "@/components/common/EmptyState";
import { GalleryLightbox } from "@/components/common/GalleryLightbox";
import { businessContent } from "@/business";
import { fetchGalleryItems } from "@/lib/sanity/gallery";
import { useReviewData } from "@/store/ReviewDataContext";
import type { GalleryItem } from "@/types/business";

type MediaFilter = "All" | "Images" | "Videos";

function GalleryVideoPreview({
  src,
  poster,
  label,
}: {
  src: string;
  poster?: string | undefined;
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || poster) {
      return;
    }

    const showPreviewFrame = () => {
      try {
        element.currentTime = 0.1;
      } catch {
        // Ignore preview-frame seek failures and leave the browser default frame.
      }
    };

    element.addEventListener("loadeddata", showPreviewFrame, { once: true });
    return () => element.removeEventListener("loadeddata", showPreviewFrame);
  }, [poster, src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      playsInline
      preload={poster ? "metadata" : "auto"}
      className="pointer-events-none aspect-[4/4.35] w-full bg-surface object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

export function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeMediaFilter, setActiveMediaFilter] =
    useState<MediaFilter>("All");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { reviews } = useReviewData();

  useEffect(() => {
    let active = true;

    const load = async () => {
      setIsLoading(true);
      const nextItems = await fetchGalleryItems();
      if (!active) return;
      setItems(nextItems);
      setIsLoading(false);
    };

    void load();

    return () => {
      active = false;
    };
  }, []);

  const categoryOptions = useMemo(() => {
    const seen = new Set<string>();
    return items
      .filter((item) => item.categoryName)
      .map((item) => ({
        name: item.categoryName!,
        slug: item.categorySlug || item.categoryName!,
      }))
      .filter((item) => {
        const key = item.slug.trim().toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesMedia =
        activeMediaFilter === "All"
          ? true
          : activeMediaFilter === "Images"
            ? item.mediaType === "Image"
            : item.mediaType === "Video";

      const matchesCategory =
        activeCategory === "All"
          ? true
          : (item.categorySlug || item.categoryName || "")
              .trim()
              .toLowerCase() === activeCategory.trim().toLowerCase();

      return matchesMedia && matchesCategory;
    });
  }, [activeCategory, activeMediaFilter, items]);

  const galleryReviews = useMemo(
    () => reviews.filter((review) => review.showInGallery === true),
    [reviews],
  );

  return (
    <>
      <header className="border-b border-border bg-background">
        <div className="container-page py-8 sm:py-9 lg:py-10">
          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl italic leading-[0.96] tracking-[0.01em] text-foreground sm:text-4xl lg:text-5xl">
              {businessContent.pages.gallery.title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {businessContent.pages.gallery.description}
            </p>
          </div>
        </div>
      </header>

      <section className="bg-surface/60">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-3">
                {(["All", "Images", "Videos"] as MediaFilter[]).map(
                  (filter) => {
                    const active = filter === activeMediaFilter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setActiveMediaFilter(filter)}
                        className={`rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                          active
                            ? "border-primary bg-primary text-primary-foreground shadow-card"
                            : "border-primary/40 bg-primary/12 text-foreground shadow-card/30 hover:-translate-y-1 hover:border-accent hover:bg-primary hover:text-primary-foreground hover:shadow-hover"
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  },
                )}
              </div>

              {categoryOptions.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveCategory("All")}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                      activeCategory === "All"
                        ? "border-foreground bg-foreground text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-foreground hover:bg-foreground hover:text-primary-foreground"
                    }`}
                  >
                    All Categories
                  </button>
                  {categoryOptions.map((category) => {
                    const active = activeCategory === category.slug;
                    return (
                      <button
                        key={category.slug}
                        type="button"
                        onClick={() => setActiveCategory(category.slug)}
                        className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                          active
                            ? "border-foreground bg-foreground text-primary-foreground"
                            : "border-border bg-background text-foreground hover:border-foreground hover:bg-foreground hover:text-primary-foreground"
                        }`}
                      >
                        {category.name}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>

          {isLoading ? (
            <div className="mt-12">
              <EmptyState title="Loading gallery..." />
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="mt-12">
              <EmptyState title="No gallery items are available at the moment. Please check back soon." />
            </div>
          ) : (
            <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
              {filteredItems.map((item, index) => (
                <li key={item.id}>
                  <article className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hover">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="group text-left"
                    >
                      <div className="relative overflow-hidden">
                        {item.mediaType === "Video" ? (
                          item.video?.url ? (
                            <GalleryVideoPreview
                              src={item.video.url}
                              poster={item.video.posterImage}
                              label={item.video.accessibilityLabel}
                            />
                          ) : (
                            <div className="aspect-[4/4.35] w-full bg-secondary/40" />
                          )
                        ) : item.image ? (
                          <img
                            src={item.image}
                            alt={item.alt}
                            loading="lazy"
                            className="aspect-[4/4.35] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : null}

                        {item.featured ? (
                          <span className="absolute left-3 top-3 rounded-full bg-foreground px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground">
                            Featured
                          </span>
                        ) : null}
                      </div>
                    </button>

                    <div className="flex flex-1 flex-col p-4">
                      <p className="eyebrow">{item.mediaType}</p>
                      <h2 className="mt-2 text-lg text-foreground">
                        {item.title}
                      </h2>
                      {item.caption ? (
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.caption}
                        </p>
                      ) : null}

                      <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
                        {item.customerName ? (
                          <span>{item.customerName}</span>
                        ) : null}
                        {item.categoryName ? (
                          <span>{item.categoryName}</span>
                        ) : null}
                        {item.productName ? (
                          <span>{item.productName}</span>
                        ) : null}
                      </div>

                      <div className="mt-auto flex flex-wrap gap-4 pt-4">
                        {item.categoryName ? (
                          <TextLink
                            to={`/services?category=${encodeURIComponent(item.categoryName)}`}
                            className="text-xs"
                          >
                            Shop {item.categoryName}
                          </TextLink>
                        ) : null}
                        {item.productId ? (
                          <TextLink
                            to={`/services/${item.productId}`}
                            className="text-xs"
                          >
                            View product
                          </TextLink>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {galleryReviews.length > 0 ? (
        <section className="border-t border-border bg-background">
          <div className="container-page py-16 sm:py-20 lg:py-24">
            <div className="max-w-2xl">
              <p className="eyebrow">Customer Reviews</p>
            </div>
            <ul className="mt-12 grid gap-6 lg:grid-cols-3">
              {galleryReviews.map((review) => (
                <li key={review.id} className="h-full">
                  <TestimonialCard testimonial={review} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <GalleryLightbox
        items={filteredItems}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(index) => setActiveIndex(index)}
      />
    </>
  );
}
