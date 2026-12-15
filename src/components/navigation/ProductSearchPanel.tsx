import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { searchProducts } from "@/lib/product-search";
import type { StorefrontProduct } from "@/lib/sanity/storefront";

type ProductSearchPanelProps = {
  open: boolean;
  onClose: () => void;
  products: StorefrontProduct[];
  mobile?: boolean;
};

export function ProductSearchPanel({
  open,
  onClose,
  products,
  mobile = false,
}: ProductSearchPanelProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const trimmedQuery = deferredQuery.trim();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(params.get("search") || "");
  }, [location.search]);

  useEffect(() => {
    if (!open) return;

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 80);

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target)) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, open]);

  const matches = useMemo(
    () => searchProducts(products, trimmedQuery),
    [products, trimmedQuery],
  );
  const visibleMatches = matches.slice(0, 6);
  const hasQuery = query.trim().length > 0;

  const openResultsPage = () => {
    const nextQuery = query.trim();
    const params = new URLSearchParams();
    if (nextQuery) {
      params.set("search", nextQuery);
    }
    navigate(`/shop${params.toString() ? `?${params.toString()}` : ""}`);
    onClose();
  };

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className={`absolute inset-x-0 top-full z-50 border-b border-border/70 ${
        mobile
          ? "bg-nav-background/90 px-4 pb-4 pt-3 backdrop-blur lg:hidden"
          : "hidden bg-nav-background/85 px-0 pb-5 pt-4 backdrop-blur lg:block"
      }`}
    >
      <div className="container-page">
        <div
          ref={panelRef}
          role="search"
          aria-label="Product search"
          className={`mx-auto overflow-hidden rounded-card border border-border bg-nav-background shadow-hover transition-all duration-300 ${
            mobile ? "max-w-none" : "max-w-5xl"
          }`}
        >
          <div className="border-b border-border/70 p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-none border border-border bg-background px-4 py-3">
                <Search
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products"
                  className="min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground md:text-sm"
                  aria-label="Search products"
                />
                {hasQuery ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear search"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-none text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex h-11 w-11 items-center justify-center rounded-none border border-border bg-background text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="max-h-[70vh] overflow-y-auto p-4 sm:p-5">
            {!trimmedQuery ? (
              <p className="text-sm text-muted-foreground">
                Start typing to search the collection.
              </p>
            ) : visibleMatches.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No products found. Try another search.
              </p>
            ) : (
              <div className="space-y-3">
                <ul className="space-y-3">
                  {visibleMatches.map((product) => (
                    <li key={product.id}>
                      <Link
                        to={`/shop/${product.slug || product.id}`}
                        onClick={onClose}
                        className="flex items-center gap-4 rounded-card border border-border bg-background p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-card"
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-16 w-16 shrink-0 rounded-card object-cover sm:h-20 sm:w-20"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {product.onSale ? (
                              <span className="inline-flex rounded-none bg-foreground px-2.5 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground">
                                Sale
                              </span>
                            ) : null}
                            {product.newArrival ? (
                              <span className="inline-flex rounded-none border border-foreground bg-background px-2.5 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-foreground">
                                New
                              </span>
                            ) : null}
                          </div>
                          <h3 className="mt-2 truncate text-base font-semibold text-foreground sm:text-lg">
                            {product.name}
                          </h3>
                          {product.category ? (
                            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                              {product.category}
                            </p>
                          ) : null}
                        </div>
                        <div className="text-right">
                          {product.onSale && product.originalPrice ? (
                            <p className="text-xs text-muted-foreground line-through">
                              {product.originalPrice}
                            </p>
                          ) : null}
                          <p className="text-sm font-semibold text-primary sm:text-base">
                            {product.price}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>

                {matches.length > visibleMatches.length ? (
                  <button
                    type="button"
                    onClick={openResultsPage}
                    className="inline-flex rounded-none border border-accent bg-placeholder px-4 py-2 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-primary hover:text-primary-foreground"
                  >
                    View all results
                  </button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
