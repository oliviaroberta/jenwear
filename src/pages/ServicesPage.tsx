import { Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { EmptyState } from "@/components/common/EmptyState";
import { TextLink } from "@/components/common/Buttons";
import { businessContent } from "@/business";
import { matchesProductSearch } from "@/lib/product-search";
import { useStorefrontData } from "@/store/StorefrontDataContext";

export function ServicesPage() {
  const { products, categories } = useStorefrontData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("All");
  const activeCollection =
    searchParams.get("collection") === "new" ? "new" : "";
  const searchTerm = (searchParams.get("search") || "").trim().toLowerCase();

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const nextCategory =
      categoryParam && categories.includes(categoryParam)
        ? categoryParam
        : "All";
    setActiveCategory(nextCategory);
  }, [categories, searchParams]);

  const services = products.filter((service) => {
    const matchesCategory =
      activeCategory === "All" ? true : service.category === activeCategory;
    const matchesCollection =
      activeCollection === "new" ? service.newArrival === true : true;
    const matchesSearch = searchTerm
      ? matchesProductSearch(service, searchTerm)
      : true;

    return matchesCategory && matchesCollection && matchesSearch;
  });
  const activeCountLabel = useMemo(() => {
    if (activeCollection === "new" && searchTerm)
      return `${services.length} new arrivals found`;
    if (activeCollection === "new" && activeCategory !== "All")
      return `${services.length} new arrivals in ${activeCategory}`;
    if (activeCollection === "new")
      return `${services.length} new arrivals available`;
    if (searchTerm && activeCategory === "All")
      return `${services.length} products found`;
    if (searchTerm)
      return `${services.length} products found in ${activeCategory}`;
    if (activeCategory === "All")
      return `${products.length} products available`;
    return `${services.length} products in ${activeCategory}`;
  }, [
    activeCategory,
    activeCollection,
    products.length,
    searchTerm,
    services.length,
  ]);

  const updateFilters = (category: string) => {
    const nextParams = new URLSearchParams();
    if (category !== "All") {
      nextParams.set("category", category);
    }
    if (activeCollection === "new") {
      nextParams.set("collection", "new");
    }
    if (searchTerm) {
      nextParams.set("search", searchParams.get("search") || searchTerm);
    }
    setSearchParams(nextParams);
  };

  const clearSearch = () => {
    const nextParams = new URLSearchParams();
    if (activeCategory !== "All") {
      nextParams.set("category", activeCategory);
    }
    if (activeCollection === "new") {
      nextParams.set("collection", "new");
    }
    setSearchParams(nextParams);
  };

  const hasAnyProducts = products.length > 0;

  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className="eyebrow">Shop Filters</p>
                <h2 className="mt-3 text-3xl text-foreground sm:text-4xl">
                  {activeCollection === "new"
                    ? "Browse New Arrivals"
                    : "Browse by category"}
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {activeCollection === "new"
                    ? businessContent.copy.services.newArrivalsHint
                    : businessContent.copy.services.categoryHint}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground">
                  <Sparkles className="h-4 w-4 text-accent" />
                  {activeCountLabel}
                </div>
                {activeCollection === "new" ? (
                  <div className="mt-4">
                    <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
                      Viewing New Arrivals
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-3 lg:justify-end">
                {categories.map((category) => {
                  const active = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => updateFilters(category)}
                      className={`rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                        active
                          ? "border-primary bg-primary text-primary-foreground shadow-card"
                          : "border-primary/40 bg-primary/12 text-foreground shadow-card/30 hover:-translate-y-1 hover:border-accent hover:bg-primary hover:text-primary-foreground hover:shadow-hover"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface/60">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          {!hasAnyProducts ? (
            <div>
              <EmptyState title="No products are available at the moment. Please check back soon." />
            </div>
          ) : services.length === 0 ? (
            <div>
              <EmptyState
                title={
                  searchTerm
                    ? "No products match your search yet"
                    : "No products in this category yet"
                }
                description={
                  searchTerm
                    ? "Try a different search or browse another category."
                    : "Try another category or publish more in-stock products in Sanity."
                }
              />
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="eyebrow">
                    {activeCollection === "new"
                      ? activeCategory === "All"
                        ? "New Arrivals"
                        : `${activeCategory} New Arrivals`
                      : activeCategory === "All"
                        ? "Entire Collection"
                        : activeCategory}
                  </p>
                  <h2 className="mt-3 text-3xl text-foreground sm:text-4xl">
                    {searchTerm
                      ? `Search results for "${searchParams.get("search") || searchTerm}"`
                      : activeCollection === "new" && activeCategory === "All"
                        ? "Freshly added products"
                        : activeCollection === "new"
                          ? `${activeCategory} new arrivals`
                          : activeCategory === "All"
                            ? "Everything in the shop"
                            : `${activeCategory} products`}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  {searchTerm ? (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="inline-flex rounded-full border border-primary/30 bg-primary/12 px-4 py-2 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-primary hover:text-primary-foreground"
                    >
                      Clear search
                    </button>
                  ) : null}
                  <TextLink to="/contact">Need help choosing?</TextLink>
                </div>
              </div>
              <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4 xl:gap-6">
                {services.map((service) => (
                  <li key={service.id} className="h-full">
                    <ServiceCard service={service} compact />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  );
}
