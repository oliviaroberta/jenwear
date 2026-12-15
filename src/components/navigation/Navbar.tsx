import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, Search } from "lucide-react";
import { businessConfig } from "@/business";
import { AnnouncementBar } from "@/components/navigation/AnnouncementBar";
import { CartButton } from "@/components/navigation/CartButton";
import { Wordmark } from "@/components/common/Wordmark";
import { useStorefrontData } from "@/store/StorefrontDataContext";
import { ProductSearchPanel } from "./ProductSearchPanel";
import { MobileMenu } from "./MobileMenu";

/** Scroll distance (px) after which the homepage navbar turns solid. */
const SOLID_AFTER_PX = 40;

const navLinkBase =
  "relative pb-1 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:duration-200";

/**
 * Homepage: fixed over the full-screen hero, transparent with white text at the top, solid white after scrolling.
 * Every other page: solid white and sticky from the start.
 */
export function Navbar() {
  const location = useLocation();
  const { products } = useStorefrontData();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const aboutItem = businessConfig.navigation.find(
    (item) => item.label === "About",
  );
  const contactItem = businessConfig.navigation.find(
    (item) => item.label === "Contact",
  );

  const isHome = location.pathname === "/";
  const searchOpen = desktopSearchOpen || mobileSearchOpen;
  // Transparent only on the homepage, at the top. An open search keeps the bar solid so it stays readable.
  const overHero = isHome && !scrolled && !searchOpen;
  // A hairline and shadow appear once the page has scrolled (or a search is open).
  const showLine = scrolled || searchOpen;

  const linkTone = overHero
    ? "text-white hover:text-white/80 after:bg-accent"
    : "text-foreground hover:text-primary-hover after:bg-primary";
  const linkClass = (isActive: boolean) =>
    `${navLinkBase} ${linkTone} ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SOLID_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!location.pathname.startsWith("/shop")) {
      setDesktopSearchOpen(false);
      setMobileSearchOpen(false);
    }
  }, [location.pathname]);

  return (
    <>
      <div className={isHome ? "fixed inset-x-0 top-0 z-30" : "sticky top-0 z-30"}>
        {/* Homepage only: the announcement sits over the top of the hero and disappears once the bar turns solid. */}
        {overHero ? <AnnouncementBar variant="overlay" /> : null}
        <header
          className={`border-b transition-[background-color,box-shadow,border-color] duration-[250ms] ${
            overHero ? "bg-transparent" : "bg-nav-background"
          } ${showLine ? "border-nav-border shadow-card" : "border-transparent"}`}
        >
          <div className="container-page">
            {/* Desktop: left links, centred logo, right links. */}
            <div className="hidden min-h-14 grid-cols-[1fr_auto_1fr] items-center gap-8 py-2 lg:grid">
              {/* Left: JENWEAR wordmark. Centre: all links in one row, centred on the page. Right: search and cart. */}
              <div className="flex items-center justify-start">
                <Wordmark variant={overHero ? "light" : "dark"} size="md" />
              </div>

              <nav aria-label="Primary" className="flex items-center justify-center gap-7">
                <NavLink to="/" end className={({ isActive }) => linkClass(isActive)}>
                  Home
                </NavLink>
                <NavLink to="/shop" className={({ isActive }) => linkClass(isActive)}>
                  Shop
                </NavLink>
                <NavLink to="/client-cam" className={({ isActive }) => linkClass(isActive)}>
                  Client Cam
                </NavLink>
                {aboutItem ? (
                  <NavLink to={aboutItem.path} className={({ isActive }) => linkClass(isActive)}>
                    About
                  </NavLink>
                ) : null}
                {contactItem ? (
                  <NavLink to={contactItem.path} className={({ isActive }) => linkClass(isActive)}>
                    Contact
                  </NavLink>
                ) : null}
              </nav>

              <div className="flex items-center justify-end gap-1">
                <button
                  type="button"
                  onClick={() => setDesktopSearchOpen((current) => !current)}
                  aria-label={desktopSearchOpen ? "Close product search" : "Open product search"}
                  aria-expanded={desktopSearchOpen}
                  className={`inline-flex h-11 w-11 items-center justify-center transition-colors duration-200 ${linkTone}`}
                >
                  <Search className="h-5 w-5" aria-hidden="true" />
                </button>
                <CartButton tone={overHero ? "light" : "dark"} />
              </div>
            </div>

            {/* Mobile and tablet: hamburger left, centred logo, search and cart right. */}
            <div className="grid min-h-12 grid-cols-[1fr_auto_1fr] items-center gap-3 py-1 lg:hidden">
              <div className="flex items-center justify-start">
                <button
                  type="button"
                  onClick={() => {
                    setMobileSearchOpen(false);
                    setMenuOpen(true);
                  }}
                  aria-label="Open menu"
                  aria-expanded={menuOpen}
                  className={`inline-flex h-11 w-11 items-center justify-center transition-colors duration-200 ${linkTone}`}
                >
                  <Menu className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <Wordmark variant={overHero ? "light" : "dark"} size="sm" />

              <div className="flex items-center justify-end gap-1">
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
                  className={`inline-flex h-11 w-11 items-center justify-center transition-colors duration-200 ${linkTone}`}
                >
                  <Search className="h-5 w-5" aria-hidden="true" />
                </button>
                <CartButton tone={overHero ? "light" : "dark"} />
              </div>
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
