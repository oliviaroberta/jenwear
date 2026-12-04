import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, X } from "lucide-react";
import { businessConfig } from "@/business";
import { PrimaryButton } from "@/components/common/Buttons";
import { SocialLinks } from "@/components/common/SocialLinks";
import { CartButton } from "@/components/navigation/CartButton";
import { useStorefrontData } from "@/store/StorefrontDataContext";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { categories, products } = useStorefrontData();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [shopOpen, setShopOpen] = useState(false);
  const shopCategories = categories.filter((category) => category !== "All");
  const hasSaleProducts = products.some((product) => product.onSale);
  const navigationItems = hasSaleProducts
    ? (() => {
        const nextItems = [...businessConfig.navigation];
        const shopIndex = nextItems.findIndex((item) => item.label === "Shop");
        if (
          shopIndex !== -1 &&
          !nextItems.some((item) => item.path === "/sale")
        ) {
          nextItems.splice(shopIndex + 1, 0, { label: "Sale", path: "/sale" });
        }
        return nextItems;
      })()
    : businessConfig.navigation;

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setShopOpen(false);
    }
  }, [open]);

  return (
    <div
      className={open ? "lg:hidden" : "pointer-events-none lg:hidden"}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-foreground/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[86%] max-w-sm flex-col bg-surface shadow-hover transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <span className="flex items-center gap-3 font-heading text-lg">
            <img
              src={businessConfig.logo}
              alt={businessConfig.businessName}
              width={36}
              height={36}
              className="h-9 w-auto object-contain"
            />
            {businessConfig.businessName}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-button border border-border text-foreground transition-colors hover:border-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-8">
          <ul className="space-y-1">
            {navigationItems.map((item, index) =>
              item.label === "Shop" ? (
                <li
                  key={item.path}
                  className={`border-b border-border/70 py-2 transition-all duration-[950ms] ${
                    open
                      ? "translate-x-0 opacity-100"
                      : "translate-x-4 opacity-0"
                  }`}
                  style={{
                    transitionDelay: open ? `${320 + index * 170}ms` : "0ms",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setShopOpen((current) => !current)}
                    className="flex w-full items-center justify-between py-2 font-heading text-2xl text-foreground transition-colors hover:text-primary"
                    aria-expanded={shopOpen}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-200 ${shopOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`grid overflow-hidden transition-all duration-200 ${shopOpen ? "grid-rows-[1fr] pt-2" : "grid-rows-[0fr]"}`}
                  >
                    <div className="min-h-0">
                      <NavLink
                        to="/services"
                        onClick={onClose}
                        className="block py-2 text-sm font-semibold text-foreground/85 transition-colors hover:text-primary"
                      >
                        All Products
                      </NavLink>
                      {shopCategories.map((category) => (
                        <NavLink
                          key={category}
                          to={`/services?category=${encodeURIComponent(category)}`}
                          onClick={onClose}
                          className="block py-2 text-sm font-semibold text-foreground/85 transition-colors hover:text-primary"
                        >
                          {category}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li
                  key={item.path}
                  className={`transition-all duration-[950ms] ${
                    open
                      ? "translate-x-0 opacity-100"
                      : "translate-x-4 opacity-0"
                  }`}
                  style={{
                    transitionDelay: open ? `${320 + index * 170}ms` : "0ms",
                  }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `block border-b border-border/70 py-4 font-heading text-2xl transition-colors hover:text-primary ${
                        isActive ? "text-primary" : "text-foreground"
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

        <div className="space-y-5 border-t border-border px-6 py-6">
          <PrimaryButton to="/services" fullWidth onClick={onClose}>
            {businessConfig.primaryCta.label}
          </PrimaryButton>
          <div className="flex justify-center">
            <CartButton />
          </div>
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}
