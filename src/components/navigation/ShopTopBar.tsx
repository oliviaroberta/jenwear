import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Heart, Search, X } from "lucide-react";
import { CartButton } from "@/components/navigation/CartButton";
import { MONOGRAM_SRC } from "@/components/common/CategoryIcon";
import { Wordmark } from "@/components/common/Wordmark";
import { searchProducts } from "@/lib/product-search";
import { useStorefrontData } from "@/store/StorefrontDataContext";
import { useWishlist } from "@/store/WishlistContext";
import { useOptionalSections } from "@/hooks/use-optional-sections";

/** Desktop links. Phones use the bottom bar instead. */
const DESKTOP_LINKS = [
  { label: "Shop", path: "/" },
  { label: "Sale", path: "/sale" },
  { label: "Client Cam", path: "/client-cam" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

/** Scroll distance (px) after which the bar over the shop banner turns solid. */
const SOLID_AFTER_PX = 24;

const desktopLinkClass = (isActive: boolean, light: boolean) =>
  `relative pb-1 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:duration-200 ${
    light ? "text-white hover:text-white/80 after:bg-white" : "text-foreground hover:text-primary-hover after:bg-primary"
  } ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`;

/**
 * App-style top bar on every page, sticky.
 * Phones: monogram, search bar, wishlist heart. (Cart and the other pages are in the bottom bar.)
 * Desktop: wordmark, search bar, page links, wishlist heart and cart.
 * Typing shows up to six matching products; Enter or the search button shows all results in the shop.
 * On the shop page the banner runs behind the bar: the bar is transparent with white icons at the top,
 * and turns solid once the page scrolls.
 */
export function ShopTopBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { products } = useStorefrontData();
  const { showSale, showClientCam } = useOptionalSections();
  // Sale and Client Cam only show once they have content in Sanity.
  const desktopLinks = DESKTOP_LINKS.filter(
    (link) => (link.path !== "/sale" || showSale) && (link.path !== "/client-cam" || showClientCam),
  );
  const [scrolled, setScrolled] = useState(false);
  const { count: wishlistCount, openPanel: openWishlist } = useWishlist();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const deferred = useDeferredValue(query.trim());

  // Keep the box in step with the shop's ?search= value.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(location.pathname === "/" ? params.get("search") || "" : "");
    setOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [open]);

  const matches = useMemo(
    () => (deferred ? searchProducts(products, deferred).slice(0, 6) : []),
    [products, deferred],
  );

  const submit = (event?: { preventDefault: () => void }) => {
    event?.preventDefault();
    const value = query.trim();
    const params = new URLSearchParams(location.pathname === "/" ? location.search : "");
    if (value) params.set("search", value);
    else params.delete("search");
    const search = params.toString();
    navigate(`/${search ? `?${search}` : ""}`);
    setOpen(false);
    inputRef.current?.blur();
  };

  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
    if (location.pathname === "/" && new URLSearchParams(location.search).has("search")) {
      const params = new URLSearchParams(location.search);
      params.delete("search");
      const search = params.toString();
      navigate(`/${search ? `?${search}` : ""}`, { replace: true });
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SOLID_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showSuggestions = open && deferred.length > 0;
  // Same rule as the shop page uses to show its full-bleed banner (no banner while showing search results).
  const bannerBehind =
    location.pathname === "/" &&
    !new URLSearchParams(location.search).get("search");
  const overHero = bannerBehind && !scrolled && !showSuggestions;

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-[background-color,border-color,box-shadow] duration-[250ms] ${
        overHero
          ? "border-transparent bg-transparent"
          : `border-nav-border bg-nav-background ${bannerBehind ? "shadow-card" : ""}`
      }`}
    >
      <div className="container-page flex h-14 items-center gap-3 lg:h-16 lg:gap-8">
        <Link
          to="/"
          aria-label="Jenwear home"
          className="inline-flex h-11 w-8 shrink-0 items-center justify-center lg:hidden"
        >
          <img src={overHero ? "/brand/jenwear-monogram-white.png" : MONOGRAM_SRC} alt="" className="h-8 w-auto" />
        </Link>
        <div className="hidden shrink-0 lg:block">
          <Wordmark variant={overHero ? "light" : "dark"} size="sm" />
        </div>

        <div ref={boxRef} className="relative min-w-0 flex-1 lg:max-w-xl">
          <form
            role="search"
            onSubmit={submit}
            className={`flex h-10 items-stretch border bg-background ${overHero ? "border-white" : "border-foreground"}`}
          >
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setOpen(false);
              }}
              placeholder="Search dresses, lip gloss…"
              aria-label="Search products"
              aria-controls={showSuggestions ? listId : undefined}
              aria-expanded={showSuggestions}
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent px-3 text-base text-foreground outline-none placeholder:text-muted-foreground md:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={clear}
                aria-label="Clear search"
                className="inline-flex w-9 items-center justify-center text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
            <button
              type="submit"
              aria-label="Search"
              className="inline-flex w-12 items-center justify-center bg-foreground text-background transition-colors hover:bg-primary-hover"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          {showSuggestions ? (
            <div
              id={listId}
              className="absolute inset-x-0 top-full z-50 mt-1 max-h-[60vh] overflow-y-auto border border-border bg-background shadow-hover"
            >
              {matches.length === 0 ? (
                <p className="px-4 py-3 text-sm text-muted-foreground">No products found.</p>
              ) : (
                <ul>
                  {matches.map((product) => (
                    <li key={product.id}>
                      <Link
                        to={`/shop/${product.slug || product.id}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 border-b border-border px-3 py-2.5 last:border-b-0 hover:bg-surface"
                      >
                        <img
                          src={product.image}
                          alt=""
                          className="h-12 w-10 shrink-0 bg-placeholder object-cover"
                        />
                        <span className="min-w-0 flex-1 truncate text-sm text-foreground">{product.name}</span>
                        <span className="shrink-0 text-sm font-semibold text-foreground">{product.price}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                onClick={() => submit()}
                className="block w-full border-t border-border px-4 py-3 text-left text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground hover:bg-surface"
              >
                See all results for “{query.trim()}”
              </button>
            </div>
          ) : null}
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {desktopLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) => desktopLinkClass(isActive, overHero)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={openWishlist}
            aria-haspopup="dialog"
            aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} saved` : ""}`}
            className={`relative inline-flex h-11 w-11 items-center justify-center transition-colors ${
              overHero ? "text-white hover:text-white/80" : "text-foreground hover:text-primary-hover"
            }`}
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            {wishlistCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-foreground">
                {wishlistCount}
              </span>
            ) : null}
          </button>
          <div className="hidden lg:block">
            <CartButton tone={overHero ? "light" : "dark"} />
          </div>
        </div>
      </div>
    </header>
  );
}
