import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Search } from "lucide-react";
import { businessConfig } from "@/business";
import { PrimaryButton } from "@/components/common/Buttons";
import { CartButton } from "@/components/navigation/CartButton";
import { useStorefrontData } from "@/store/StorefrontDataContext";
import { ProductSearchPanel } from "./ProductSearchPanel";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const location = useLocation();
  const { categories, products } = useStorefrontData();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const shopCategories = useMemo(
    () => categories.filter((category) => category !== "All"),
    [categories],
  );
  const hasSaleProducts = useMemo(
    () => products.some((product) => product.onSale),
    [products],
  );
  const navigationItems = useMemo(() => {
    if (!hasSaleProducts) {
      return businessConfig.navigation;
    }

    const nextItems = [...businessConfig.navigation];
    const shopIndex = nextItems.findIndex((item) => item.label === "Shop");
    if (shopIndex === -1 || nextItems.some((item) => item.path === "/sale")) {
      return nextItems;
    }

    nextItems.splice(shopIndex + 1, 0, { label: "Sale", path: "/sale" });
    return nextItems;
  }, [hasSaleProducts]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/services") {
      setDesktopSearchOpen(false);
      setMobileSearchOpen(false);
    }
  }, [location.pathname]);

  return (
    <>
      <div className="sticky top-0 z-30">
        <header
          className={`border-b bg-background/95 backdrop-blur transition-shadow duration-200 ${
            scrolled || desktopSearchOpen || mobileSearchOpen
              ? "border-border shadow-card"
              : "border-transparent"
          }`}
        >
          <div className="container-page grid min-h-22 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-6 py-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="flex min-w-0 items-center">
              <Link
                to="/"
                className="flex items-center gap-3"
                aria-label={`${businessConfig.businessName} home`}
              >
                <img
                  src={businessConfig.logo}
                  alt={businessConfig.businessName}
                  width={56}
                  height={56}
                  className="h-12 w-auto object-contain sm:h-14"
                />
                <span className="flex flex-col leading-none">
                  <span className="whitespace-nowrap font-heading text-lg tracking-tight sm:text-2xl">
                    {businessConfig.businessName}
                  </span>
                  <span className="mt-1 hidden text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground sm:block">
                    {businessConfig.tagline}
                  </span>
                </span>
              </Link>
            </div>

            <div className="hidden items-center justify-center lg:flex">
              <nav aria-label="Primary" className="block">
                <ul className="flex items-center gap-8">
                  {navigationItems.map((item) =>
                    item.label === "Shop" ? (
                      <li
                        key={item.path}
                        className="relative"
                        onMouseEnter={() => setShopOpen(true)}
                        onMouseLeave={() => setShopOpen(false)}
                      >
                        <button
                          type="button"
                          className={`relative inline-flex items-center gap-2 pb-1 text-sm font-medium tracking-wide transition-all duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-200 hover:-translate-y-0.5 hover:text-primary ${
                            location.pathname === "/services"
                              ? "text-primary after:scale-x-100"
                              : "text-foreground after:scale-x-0"
                          }`}
                          aria-expanded={shopOpen}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${shopOpen ? "rotate-180" : ""}`}
                            aria-hidden="true"
                          />
                        </button>
                        <div
                          className={`absolute left-0 top-full z-40 pt-4 transition-all duration-150 ${
                            shopOpen
                              ? "pointer-events-auto translate-y-0 opacity-100"
                              : "pointer-events-none -translate-y-1 opacity-0"
                          }`}
                        >
                          <div className="min-w-56 rounded-card border border-border bg-surface p-2 shadow-hover">
                            <Link
                              to="/services"
                              className="block rounded-button px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary hover:text-primary"
                              onClick={() => setShopOpen(false)}
                            >
                              All Products
                            </Link>
                            {shopCategories.map((category) => (
                              <Link
                                key={category}
                                to={`/services?category=${encodeURIComponent(category)}`}
                                className="block rounded-button px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary hover:text-primary"
                                onClick={() => setShopOpen(false)}
                              >
                                {category}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </li>
                    ) : (
                      <li key={item.path}>
                        <NavLink
                          to={item.path}
                          end={item.path === "/"}
                          className={({ isActive }) =>
                            `relative pb-1 text-sm font-medium tracking-wide transition-all duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-200 hover:-translate-y-0.5 hover:text-primary ${
                              isActive
                                ? "text-primary after:scale-x-100"
                                : "text-foreground after:scale-x-0"
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                      </li>
                    ),
                  )}
                </ul>
              </nav>
            </div>

            <div className="flex items-center justify-end gap-3 lg:min-w-[22rem]">
              <PrimaryButton
                to="/services"
                className="hidden px-5 py-2.5 lg:inline-flex"
              >
                {businessConfig.primaryCta.label}
              </PrimaryButton>
              <CartButton className="hidden lg:inline-flex" />
              <div className="hidden lg:flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => setDesktopSearchOpen((current) => !current)}
                  aria-label={
                    desktopSearchOpen
                      ? "Close product search"
                      : "Open product search"
                  }
                  aria-expanded={desktopSearchOpen}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-card/20 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setMobileSearchOpen((current) => !current);
                }}
                aria-label={
                  mobileSearchOpen
                    ? "Close product search"
                    : "Open product search"
                }
                aria-expanded={mobileSearchOpen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-card/20 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground lg:hidden"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen(false);
                  setMenuOpen(true);
                }}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-border bg-surface/90 text-foreground shadow-card/30 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-card lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>
        <ProductSearchPanel
          open={desktopSearchOpen}
          onClose={() => setDesktopSearchOpen(false)}
          products={products}
        />
        <ProductSearchPanel
          open={mobileSearchOpen}
          onClose={() => setMobileSearchOpen(false)}
          products={products}
          mobile
        />
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
