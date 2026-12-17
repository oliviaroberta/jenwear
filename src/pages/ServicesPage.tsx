import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { CategoryIcon } from "@/components/common/CategoryIcon";
import { ProductCardSkeleton } from "@/components/common/Skeletons";
import { ActiveChips, FilterSidebar, type FilterChip } from "@/components/shop/ShopFilters";
import {
  SORT_OPTIONS,
  applyShopFilters,
  buildPriceRanges,
  hasActiveFilters,
  parseShopFilters,
  priceLabel,
  sortSizes,
  type SortValue,
} from "@/lib/shop-filters";
import { whatsappLink } from "@/lib/whatsapp";
import { HeroCarousel } from "@/sections/home/HeroCarousel";
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";

const PAGE_SIZE = 24;

/** Feed tabs, kept in the URL as ?tab=new or ?tab=bestsellers ("For you" has no parameter). */
const FEED_TABS = [
  { value: "", label: "For you" },
  { value: "new", label: "New in" },
  { value: "bestsellers", label: "Bestsellers" },
] as const;
type FeedTab = (typeof FEED_TABS)[number]["value"];

/** How many product photos the banner slideshow shows. */
const BANNER_PHOTOS = 8;

/** A shuffled copy (Fisher–Yates), so the banner shows the products in a new order on every visit. */
function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    const a = copy[index];
    const b = copy[swap];
    if (a === undefined || b === undefined) continue;
    copy[index] = b;
    copy[swap] = a;
  }
  return copy;
}

const TAB_EMPTY: Record<FeedTab, string> = {
  "": "Nothing here yet — check back soon",
  new: "No new arrivals right now",
  bestsellers: "Bestsellers are coming soon",
};

/**
 * The shop is the main page (/), laid out like a shopping app: a banner carousel, round category icons,
 * For you / New in / Bestsellers tabs, then a long two-column feed that loads more as you scroll.
 * Round category icons on top. Phones and tablets: a product grid with a sort control under the icons.
 * Desktop: a filter sidebar, active filter chips, the count and sort above a three-column grid.
 * Every filter is kept in the URL, so links and the back button work.
 */
export function ServicesPage() {
  const { products, categories, categoryCards, isLoading } = useStorefrontData();
  const { config, content } = useSiteContent();
  const [searchParams, setSearchParams] = useSearchParams();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categoryNames = useMemo(
    () => categories.filter((category) => category !== "All"),
    [categories],
  );
  const filters = useMemo(
    () => parseShopFilters(searchParams, categoryNames),
    [searchParams, categoryNames],
  );
  const tabParam = searchParams.get("tab") || "";
  const tab: FeedTab = FEED_TABS.some((item) => item.value === tabParam) ? (tabParam as FeedTab) : "";

  // The feed for the chosen tab. New in: ticked New arrival. Bestsellers: ticked Bestseller.
  const tabProducts = useMemo(
    () =>
      tab === "new"
        ? products.filter((product) => product.newArrival)
        : tab === "bestsellers"
          ? products.filter((product) => product.bestseller)
          : products,
    [products, tab],
  );
  // Banner slideshow: her product photos in a random order, all with the text of the first banner slide
  // (Sanity: Home page > Banner slides, or the default text). Photos she adds as banner slides are mixed in.
  const bannerSlides = useMemo(() => {
    const first = content.heroSlides[0];
    if (!first) return [];
    // The text only: each photo brings its own image (and phone image).
    const { mobileImage: _firstMobileImage, ...text } = first;
    const ownBanners = content.heroSlides.filter((slide) => slide.id !== "hero-fallback" && slide.image);
    const productPhotos = products
      .filter((product) => Boolean(product.image))
      .map((product) => ({
        ...text,
        id: `banner-product-${product.id}`,
        image: product.image,
        imageAlt: product.name,
        mobileImage: product.image,
      }));
    const photos = shuffled([
      ...ownBanners.map((slide) => ({ ...text, id: slide.id, image: slide.image, imageAlt: slide.imageAlt, ...(slide.mobileImage ? { mobileImage: slide.mobileImage } : {}) })),
      ...productPhotos,
    ]).slice(0, BANNER_PHOTOS);
    // No products yet: keep the default banner.
    return photos.length > 0 ? photos : content.heroSlides;
  }, [products, content.heroSlides]);

  const filtered = useMemo(() => {
    const result = applyShopFilters(tabProducts, filters);
    // For you, in the default order: products ticked Featured come first.
    if (tab === "" && filters.sort === "newest") {
      return [...result.filter((product) => product.featured), ...result.filter((product) => !product.featured)];
    }
    return result;
  }, [tabProducts, filters, tab]);
  const filtersActive = hasActiveFilters(filters);
  const visible = filtered.slice(0, visibleCount);
  const countText = `${filtered.length} ${filtered.length === 1 ? "product" : "products"}`;

  // Sidebar options. Category counts use the other filters, so each count is what that category would show.
  // Products in view: those in the chosen category. Size and shade options come from these, so a size or
  // shade filter only appears when the products on screen have sizes or shades (for example, not for lip gloss).
  const inView = useMemo(
    () =>
      filters.category
        ? tabProducts.filter((product) => (product.category || "").toLowerCase() === filters.category.toLowerCase())
        : tabProducts,
    [tabProducts, filters.category],
  );
  const sizeOptions = useMemo(
    () => sortSizes(inView.flatMap((product) => (product.sizes || []).map((size) => size.size))),
    [inView],
  );
  const shadeOptions = useMemo(() => {
    const seen = new Map<string, string>();
    for (const product of inView) {
      for (const shade of product.shades || []) {
        if (!seen.has(shade.name)) seen.set(shade.name, shade.colour);
      }
    }
    return Array.from(seen, ([name, colour]) => ({ name, colour }));
  }, [inView]);
  const priceRanges = useMemo(
    () => buildPriceRanges(products.map((product) => product.amount)),
    [products],
  );
  const sidebarBase = useMemo(
    () => applyShopFilters(tabProducts, filters, { ignoreCategory: true }),
    [tabProducts, filters],
  );
  const categoryCounts = useMemo(
    () =>
      categoryNames.map((name) => ({
        name,
        count: sidebarBase.filter(
          (product) => (product.category || "").toLowerCase() === name.toLowerCase(),
        ).length,
      })),
    [categoryNames, sidebarBase],
  );

  /** Sets or clears URL parameters, keeping the others. Filtering is instant; typing in price boxes replaces history. */
  const changeParams = (changes: Record<string, string | null>, replace = false) => {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
    }
    setSearchParams(next, { replace });
    setVisibleCount(PAGE_SIZE);
  };

  const clearFilters = () =>
    changeParams({ category: null, size: null, shade: null, min: null, max: null, instock: null, sale: null, search: null });

  // Endless feed: show more products when the bottom of the list comes into view.
  const sentinelRef = useRef<HTMLDivElement>(null);
  const hasMore = filtered.length > visibleCount;
  useEffect(() => {
    const target = sentinelRef.current;
    if (!target || !hasMore || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((count) => count + PAGE_SIZE);
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, visibleCount]);

  const chips: FilterChip[] = [];
  if (filters.search) {
    chips.push({
      key: "search",
      label: `“${filters.search}”`,
      onRemove: () => changeParams({ search: null }),
    });
  }
  if (filters.category) {
    chips.push({
      key: "category",
      label: filters.category,
      onRemove: () => changeParams({ category: null }),
    });
  }
  for (const size of filters.sizes) {
    chips.push({
      key: `size-${size}`,
      label: `Size ${size}`,
      onRemove: () =>
        changeParams({ size: filters.sizes.filter((item) => item !== size).join(",") || null }),
    });
  }
  for (const shade of filters.shades) {
    chips.push({
      key: `shade-${shade}`,
      label: `Shade ${shade}`,
      onRemove: () =>
        changeParams({ shade: filters.shades.filter((item) => item !== shade).join(",") || null }),
    });
  }
  if (filters.min !== null || filters.max !== null) {
    chips.push({
      key: "price",
      label: priceLabel(filters.min, filters.max),
      onRemove: () => changeParams({ min: null, max: null }),
    });
  }
  if (filters.inStock) {
    chips.push({ key: "instock", label: "In stock", onRemove: () => changeParams({ instock: null }) });
  }
  if (filters.onSale) {
    chips.push({ key: "sale", label: "On sale", onRemove: () => changeParams({ sale: null }) });
  }

  const sortControl = (
    <select
      value={filters.sort}
      onChange={(event) =>
        changeParams({ sort: event.target.value === "newest" ? null : event.target.value })
      }
      aria-label="Sort products"
      className="border border-input bg-background px-3 py-2 text-[13px] normal-case tracking-normal text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {SORT_OPTIONS.map((option: { value: SortValue; label: string }) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );

  const hasWhatsApp = Boolean(config.whatsapp) && !config.whatsapp.startsWith("TODO");
  const imageFor = (name: string) => categoryCards.find((card) => card.name === name)?.image;

  return (
    <>
      {/* The page title is removed from view, but stays available to screen readers. */}
      <h1 className="sr-only">{filters.search ? `Results for ${filters.search}` : "Shop"}</h1>

      {/* Banner carousel (Sanity: Home page > Banner slides). Hidden while showing search results. */}
      {filters.search ? (
        <div className="container-page pt-5">
          <p className="text-sm text-muted-foreground">
            {countText} for <span className="font-semibold text-foreground">“{filters.search}”</span>
          </p>
        </div>
      ) : content.heroSlides.length > 0 ? (
        // Full width, edge to edge, and pulled up behind the transparent top bar (h-14, lg:h-16).
        <div className="-mt-14 lg:-mt-16">
          <HeroCarousel slides={bannerSlides} variant="banner" />
        </div>
      ) : null}

      {/* Round category icons, at the top of the shop on every screen. */}
      <div className="container-page mt-5 sm:mt-7">
        <nav
          aria-label="Categories"
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-5 sm:overflow-visible sm:px-0"
        >
          {categoryNames.map((name) => (
            <CategoryIcon
              key={name}
              name={name}
              image={imageFor(name)}
              selected={filters.category === name}
              // No "All" icon: tapping the selected category again shows everything.
              onSelect={() => changeParams({ category: filters.category === name ? null : name })}
            />
          ))}
        </nav>
      </div>

      {/* Feed tabs, kept under the top bar while scrolling. */}
      <div className="sticky top-14 z-20 mt-5 border-b border-hairline bg-background sm:mt-6 lg:top-16">
        <div
          role="tablist"
          aria-label="Product feed"
          className="container-page flex gap-2 py-2.5"
        >
          {FEED_TABS.map((item) => {
            const active = tab === item.value;
            return (
              <button
                key={item.value || "for-you"}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => changeParams({ tab: item.value || null })}
                className={`flex-1 px-2 py-2 text-center text-[13px] font-semibold transition-colors ${
                  active
                    ? "bg-foreground text-background"
                    : "bg-surface text-foreground hover:bg-placeholder"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="container-page pt-4 sm:pt-6 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-12">
        <aside aria-label="Filters" className="hidden lg:sticky lg:top-36 lg:block">
          <FilterSidebar
            categories={categoryCounts}
            totalCount={sidebarBase.length}
            activeCategory={filters.category}
            sizes={sizeOptions}
            selectedSizes={filters.sizes}
            shades={shadeOptions}
            selectedShades={filters.shades}
            priceRanges={priceRanges}
            min={filters.min}
            max={filters.max}
            inStock={filters.inStock}
            onSale={filters.onSale}
            hasActive={filtersActive}
            onChange={changeParams}
            onClearAll={clearFilters}
          />
        </aside>

        <section className="min-w-0">
          {/* Desktop only: active chips on the left, count and sort on the right. */}
          <div className="mb-6 hidden lg:flex lg:items-center lg:justify-between lg:gap-6">
            <ActiveChips chips={chips} />
            <div className="flex shrink-0 items-center gap-6">
              <p className="text-sm text-muted-foreground">{countText}</p>
              <label className="flex items-center gap-2 text-[13px] uppercase tracking-[0.12em] text-muted-foreground">
                <span>Sort</span>
                {sortControl}
              </label>
            </div>
          </div>

          {isLoading ? (
            <ul className="grid grid-cols-2 gap-x-2.5 gap-y-5 md:grid-cols-3 md:gap-x-4 md:gap-y-7 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <li key={index} className="h-full">
                  <ProductCardSkeleton />
                </li>
              ))}
            </ul>
          ) : filtered.length === 0 ? (
            products.length === 0 ? (
              <div className="mx-auto max-w-md py-16 text-center">
                <h2 className="font-heading text-[2rem] font-semibold text-foreground">
                  New products are coming soon
                </h2>
                {hasWhatsApp ? (
                  <div className="mt-8">
                    <PrimaryButton href={whatsappLink(config.whatsappMessage, config.whatsapp)}>
                      Chat on WhatsApp
                    </PrimaryButton>
                  </div>
                ) : null}
              </div>
            ) : filtersActive || filters.search ? (
              <div className="mx-auto max-w-md py-16 text-center">
                <h2 className="font-heading text-[2rem] font-semibold text-foreground">
                  No products match these filters
                </h2>
                <div className="mt-8">
                  <SecondaryButton onClick={clearFilters}>Clear filters</SecondaryButton>
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-md py-16 text-center">
                <h2 className="font-heading text-[2rem] font-semibold text-foreground">
                  {TAB_EMPTY[tab]}
                </h2>
                <div className="mt-8">
                  <SecondaryButton onClick={() => changeParams({ category: null, tab: null })}>
                    View all
                  </SecondaryButton>
                </div>
              </div>
            )
          ) : (
            <>
              <ul className="grid grid-cols-2 gap-x-2.5 gap-y-5 md:grid-cols-3 md:gap-x-4 md:gap-y-7 xl:grid-cols-4">
                {visible.map((product) => (
                  <li key={product.id} className="h-full">
                    <ServiceCard service={product} variant="feed" />
                  </li>
                ))}
              </ul>
              <div ref={sentinelRef} aria-hidden="true" />
              {hasMore ? (
                <div className="mt-6 flex justify-center sm:mt-8">
                  <SecondaryButton onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                    Load more
                  </SecondaryButton>
                </div>
              ) : null}
            </>
          )}
        </section>
      </div>
    </>
  );
}
