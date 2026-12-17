import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { businessConfig } from "@/business";
import { PrimaryButton } from "@/components/common/Buttons";
import { SocialLinks } from "@/components/common/SocialLinks";
import { CartButton } from "@/components/navigation/CartButton";
import { Wordmark } from "@/components/common/Wordmark";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  /** Links to list. Defaults to businessConfig.navigation. The bottom bar's "More" passes its own. */
  items?: { label: string; path: string }[];
};

export function MobileMenu({ open, onClose, items }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const navigationItems = items ?? businessConfig.navigation;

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
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[86%] max-w-sm flex-col bg-nav-background transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-accent px-6 py-5">
          <Wordmark variant="dark" size="sm" asLink={false} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center border border-accent text-foreground transition-colors hover:text-primary-hover"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-8">
          <ul className="space-y-1">
            {navigationItems.map((item, index) => (
              <li
                key={item.path}
                className={`transition-all duration-[950ms] ${
                  open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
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
                    `block border-b border-accent py-4 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors hover:text-primary-hover ${
                      isActive ? "text-primary" : "text-foreground"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-5 border-t border-accent px-6 py-6">
          <PrimaryButton to="/" fullWidth onClick={onClose}>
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
