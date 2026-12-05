import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { ProductCardSkeleton } from "@/components/common/Skeletons";
import { matchesProductSearch } from "@/lib/product-search";
import { whatsappLink } from "@/lib/whatsapp";
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";
import type { ServiceItem } from "@/types/business";

const PAGE_SIZE = 24;

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

type SortValue = (typeof SORT_OPTIONS)[number]["value"];

/** Newest first by launch date. Products without a launch date keep their order at the end. */
function sortNewest(list: ServiceItem[]) {
  return [...list].sort((first, second) => {
    const a = first.launchDate ? Date.parse(first.launchDate) : Number.NEGATIVE_INFINITY;
    const b = second.launchDate ? Date.parse(second.launchDate) : Number.NEGATIVE_INFINITY;
    return b - a;
  });
}

/** The shop: category tabs and sort in one bar, a product grid, and "Load more". */
export function ServicesPage() {
  const { products, categories, isLoading } = useStorefrontData();
  const { config } = useSiteContent();
  const [searchParams, setSearchParams] = useSearchParams();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categoryNames = useMemo(
    () => categories.filter((category) => category !== "All"),
    [categories],
  );

  // Selected category comes from the URL, matched case-insensitively. Unknown values show All.
  const categoryParam = (searchParams.get("category") || "").trim().toLowerCase();
  const activeCategory =
    categoryNames.find((name) => name.toLowerCase() === categoryParam) || "All";

  const sortParam = searchParams.get("sort");
  const sort: SortValue = SORT_OPTIONS.some((option) => option.value === sortParam)
    ? (sortParam as SortValue)
    : "newest";

  const searchTerm = (searchParams.get("search") || "").trim().toLowerCase();

  const filtered = useMemo(() => {
    const matching = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        (product.category || "").toLowerCase() === activeCategory.toLowerCase();
      const matchesSearch = searchTerm ? matchesProductSearch(product, searchTerm) : true;
      return matchesCategory && matchesSearch;
    });

    if (sort === "price-asc") return [...matching].sort((a, b) => a.amount - b.amount);
    if (sort === "price-desc") return [...matching].sort((a, b) => b.amount - a.amount);
    return sortNewest(matching);
  }, [products, activeCategory, searchTerm, sort]);

  const visible = filtered.slice(0, visibleCount);
  const countText = `${filtered.length} ${filtered.length === 1 ? "piece" : "pieces"}`;

  /** Updates one URL parameter, keeping the others, so filters can be shared and the back button works. */
  const updateParam = (key: string, value: string, defaultValue: string) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== defaultValue) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
    setVisibleCount(PAGE_SIZE);
  };

  const hasWhatsApp = Boolean(config.whatsapp) && !config.whatsapp.startsWith("TODO");

  return (
    <>
      <header className="bg-background pt-12 sm:pt-14">
        <div className="container-page text-center">
          <div className="flex items-center gap-6 sm:gap-8">
            <span className="h-px flex-1 bg-accent" aria-hidden="true" />
            <h1 className="font-heading text-[2.5rem] font-semibold leading-none text-foreground sm:text-[3rem]">
              Shop
            </h1>
            <span className="h-px flex-1 bg-accent" aria-hidden="true" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{countText}</p>
        </div>
      </header>

      <div className="sticky top-12 z-20 mt-6 border-y border-hairline bg-background lg:top-14">
        <div className="container-page flex items-center justify-between gap-4 py-3">
          <nav
            aria-label="Categories"
            className="flex min-w-0 flex-1 gap-6 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {["All", ...categoryNames].map((name) => {
              const selected = name === activeCategory;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateParam("category", name === "All" ? "" : name, "")}
                  className={`shrink-0 pb-1 max-sm:-my-3 max-sm:py-3 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${
                    selected
                      ? "border-b-[1.5px] border-accent text-foreground"
                      : "border-b-[1.5px] border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </nav>

          <label className="flex shrink-0 items-center gap-2 text-[13px] uppercase tracking-[0.12em] text-muted-foreground">
            <span className="hidden sm:inline">Sort</span>
            <select
              value={sort}
              onChange={(event) => updateParam("sort", event.target.value, "newest")}
              aria-label="Sort products"
              className="border border-input bg-background px-3 py-2 text-[13px] normal-case tracking-normal text-foreground focus:border-ring focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <section className="container-page pt-6 sm:pt-8">
        {isLoading ? (
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-3 md:gap-7 lg:grid-cols-4">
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
                New pieces are coming soon
              </h2>
              {hasWhatsApp ? (
                <div className="mt-8">
                  <PrimaryButton href={whatsappLink(config.whatsappMessage, config.whatsapp)}>
                    Chat on WhatsApp
                  </PrimaryButton>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="mx-auto max-w-md py-16 text-center">
              <h2 className="font-heading text-[2rem] font-semibold text-foreground">
                Nothing here yet — check back soon
              </h2>
              <div className="mt-8">
                <SecondaryButton onClick={() => updateParam("category", "", "")}>
                  View all
                </SecondaryButton>
              </div>
            </div>
          )
        ) : (
          <>
            <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-3 md:gap-7 lg:grid-cols-4">
              {visible.map((product) => (
                <li key={product.id} className="h-full">
                  <ServiceCard service={product} />
                </li>
              ))}
            </ul>
            {filtered.length > visibleCount ? (
              <div className="mt-6 sm:mt-8 flex justify-center">
                <SecondaryButton onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                  Load more
                </SecondaryButton>
              </div>
            ) : null}
          </>
        )}
      </section>
    </>
  );
}
