import { useMemo, useState } from "react";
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
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";

const PAGE_SIZE = 24;

/**
 * The shop. Round category icons on top. Phones and tablets: a product grid with a sort control under the icons.
 * Desktop: a filter sidebar, active filter chips, the count and sort above a three-column grid.
 * Every filter is kept in the URL, so links and the back button work.
 */
export function ServicesPage() {
  const { products, categories, categoryCards, isLoading } = useStorefrontData();
  const { config } = useSiteContent();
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
  const filtered = useMemo(() => applyShopFilters(products, filters), [products, filters]);
  const filtersActive = hasActiveFilters(filters);
  const visible = filtered.slice(0, visibleCount);
  const countText = `${filtered.length} ${filtered.length === 1 ? "product" : "products"}`;

  // Sidebar options. Category counts use the other filters, so each count is what that category would show.
  // Products in view: those in the chosen category. Size and shade options come from these, so a size or
  // shade filter only appears when the products on screen have sizes or shades (for example, not for lip gloss).
  const inView = useMemo(
    () =>
      filters.category
        ? products.filter((product) => (product.category || "").toLowerCase() === filters.category.toLowerCase())
        : products,
    [products, filters.category],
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
    () => applyShopFilters(products, filters, { ignoreCategory: true }),
    [products, filters],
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
    changeParams({ category: null, size: null, shade: null, min: null, max: null, instock: null, sale: null });

  const chips: FilterChip[] = [];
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
      <header className="bg-background pt-12 sm:pt-14">
        <div className="container-page text-center">
          {/* The page title is removed from view, but stays available to screen readers. */}
          <h1 className="sr-only">Shop</h1>
          <p className="text-sm text-muted-foreground lg:hidden">{countText}</p>
        </div>
      </header>

      {/* Round category icons, at the top of the shop on every screen. */}
      <div className="container-page mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:grid-cols-[1fr_auto_1fr] sm:items-center lg:grid-cols-1">
        <div className="hidden sm:block lg:hidden" aria-hidden="true" />

        <nav
          aria-label="Categories"
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-5 sm:overflow-visible sm:px-0"
        >
          <CategoryIcon
            name="All"
            monogram
            selected={filters.category === ""}
            onSelect={() => changeParams({ category: null })}
          />
          {categoryNames.map((name) => (
            <CategoryIcon
              key={name}
              name={name}
              image={imageFor(name)}
              selected={filters.category === name}
              onSelect={() => changeParams({ category: name })}
            />
          ))}
        </nav>

        <label className="flex items-center justify-end gap-2 text-[13px] uppercase tracking-[0.12em] text-muted-foreground sm:justify-end lg:hidden">
          <span className="hidden sm:inline">Sort</span>
          {sortControl}
        </label>
      </div>

      <div className="container-page pt-6 sm:pt-8 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-12">
        <aside aria-label="Filters" className="hidden lg:sticky lg:top-24 lg:block">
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
            <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-3 md:gap-7 lg:grid-cols-3">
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
            ) : filtersActive ? (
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
                  Nothing here yet — check back soon
                </h2>
                <div className="mt-8">
                  <SecondaryButton onClick={() => changeParams({ category: null })}>
                    View all
                  </SecondaryButton>
                </div>
              </div>
            )
          ) : (
            <>
              <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-3 md:gap-7 lg:grid-cols-3">
                {visible.map((product) => (
                  <li key={product.id} className="h-full">
                    <ServiceCard service={product} />
                  </li>
                ))}
              </ul>
              {filtered.length > visibleCount ? (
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
