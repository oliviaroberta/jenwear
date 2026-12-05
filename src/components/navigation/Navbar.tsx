import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, Search } from "lucide-react";
import { businessConfig } from "@/business";
import { CartButton } from "@/components/navigation/CartButton";
import { Wordmark } from "@/components/common/Wordmark";
import { useStorefrontData } from "@/store/StorefrontDataContext";
import { ProductSearchPanel } from "./ProductSearchPanel";
import { MobileMenu } from "./MobileMenu";

const navLinkClass =
  "relative pb-1 text-[13px] font-medium uppercase tracking-[0.08em] text-foreground transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-200 hover:text-accent-text";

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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
      <div className="sticky top-0 z-30">
        <header
          className={`border-b bg-background transition-shadow duration-200 ${
            scrolled || desktopSearchOpen || mobileSearchOpen
              ? "border-accent shadow-card"
              : "border-transparent"
          }`}
        >
          <div className="container-page">
            {/* Desktop: left links, centred logo, right links. */}
            <div className="hidden min-h-14 grid-cols-[1fr_auto_1fr] items-center gap-8 py-2 lg:grid">
              {/* Left: Home, Shop, Client Cam. Shop stays active on /shop and /shop/:slug. Home is active on / only. */}
              <nav aria-label="Primary" className="flex items-center justify-start gap-8">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `${navLinkClass} ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/shop"
                  className={({ isActive }) =>
                    `${navLinkClass} ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`
                  }
                >
                  Shop
                </NavLink>
                <NavLink
                  to="/client-cam"
                  className={({ isActive }) =>
                    `${navLinkClass} ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`
                  }
                >
                  Client Cam
                </NavLink>
              </nav>
              <Wordmark variant="dark" size="md" />

              {/* Right: About, Contact, then search and cart. */}
              <div className="flex items-center justify-end gap-7">
                <nav aria-label="Secondary" className="flex items-center gap-7">
                  {aboutItem ? (
                    <NavLink
                      to={aboutItem.path}
                      className={({ isActive }) =>
                        `${navLinkClass} ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`
                      }
                    >
                      About
                    </NavLink>
                  ) : null}
                  {contactItem ? (
                    <NavLink
                      to={contactItem.path}
                      className={({ isActive }) =>
                        `${navLinkClass} ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`
                      }
                    >
                      Contact
                    </NavLink>
                  ) : null}
                </nav>
                <button
                  type="button"
                  onClick={() => setDesktopSearchOpen((current) => !current)}
                  aria-label={
                    desktopSearchOpen
                      ? "Close product search"
                      : "Open product search"
                  }
                  aria-expanded={desktopSearchOpen}
                  className="inline-flex h-11 w-11 items-center justify-center text-foreground transition-colors duration-200 hover:text-accent-text"
                >
                  <Search className="h-5 w-5" aria-hidden="true" />
                </button>
                <CartButton />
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
                  className="inline-flex h-11 w-11 items-center justify-center text-foreground transition-colors duration-200 hover:text-accent-text"
                >
                  <Menu className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <Wordmark variant="dark" size="sm" />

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
                  className="inline-flex h-11 w-11 items-center justify-center text-foreground transition-colors duration-200 hover:text-accent-text"
                >
                  <Search className="h-5 w-5" aria-hidden="true" />
                </button>
                <CartButton />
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
