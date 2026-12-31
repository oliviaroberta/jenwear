import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Camera, Menu, ShoppingBag, Store, Tag, type LucideIcon } from "lucide-react";
import { useCart } from "@/store/CartContext";
import { useOptionalSections } from "@/hooks/use-optional-sections";
import { MobileMenu } from "./MobileMenu";

/** Pages behind the "More" tab. */
const MORE_ITEMS = [
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
  { label: "Delivery & returns", path: "/delivery-returns" },
];

/** Bar height without the iPhone home-indicator area. Pages pad their bottom by this (see MainLayout). */
export const BOTTOM_NAV_HEIGHT = 64;

const tabClass = (isActive: boolean) =>
  `relative flex h-full flex-1 flex-col items-center justify-center gap-1 text-[10px] font-medium uppercase tracking-[0.08em] transition-colors ${
    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
  }`;

function TabIcon({ Icon, active }: { Icon: LucideIcon; active: boolean }) {
  return <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.2 : 1.6} aria-hidden="true" />;
}

/**
 * App-style bottom bar on phones and tablets: Shop, Sale, Client Cam, Cart, More.
 * Sale and Client Cam only show once they have content in Sanity.
 * Hidden on desktop, where the top bar carries the links.
 */
export function BottomNav() {
  const { itemCount } = useCart();
  const [moreOpen, setMoreOpen] = useState(false);
  const { showSale, showClientCam } = useOptionalSections();

  return (
    <>
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-nav-border bg-nav-background pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <div className="mx-auto flex max-w-xl items-stretch" style={{ height: BOTTOM_NAV_HEIGHT }}>
          <NavLink to="/" end className={({ isActive }) => tabClass(isActive)}>
            {({ isActive }) => (
              <>
                <TabIcon Icon={Store} active={isActive} />
                Shop
              </>
            )}
          </NavLink>
          {showSale ? (
            <NavLink to="/sale" className={({ isActive }) => tabClass(isActive)}>
              {({ isActive }) => (
                <>
                  <TabIcon Icon={Tag} active={isActive} />
                  Sale
                </>
              )}
            </NavLink>
          ) : null}
          {showClientCam ? (
            <NavLink to="/client-cam" className={({ isActive }) => tabClass(isActive)}>
              {({ isActive }) => (
                <>
                  <TabIcon Icon={Camera} active={isActive} />
                  Client Cam
                </>
              )}
            </NavLink>
          ) : null}
          <NavLink
            to="/cart"
            aria-label={`Cart${itemCount ? `, ${itemCount} item${itemCount === 1 ? "" : "s"}` : ""}`}
            className={({ isActive }) => tabClass(isActive)}
          >
            {({ isActive }) => (
              <>
                <span className="relative">
                  <TabIcon Icon={ShoppingBag} active={isActive} />
                  {itemCount > 0 ? (
                    <span className="absolute -right-2.5 -top-1.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-semibold text-background">
                      {itemCount}
                    </span>
                  ) : null}
                </span>
                Cart
              </>
            )}
          </NavLink>
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-expanded={moreOpen}
            aria-haspopup="dialog"
            className={tabClass(moreOpen)}
          >
            <TabIcon Icon={Menu} active={moreOpen} />
            More
          </button>
        </div>
      </nav>

      <MobileMenu open={moreOpen} onClose={() => setMoreOpen(false)} items={MORE_ITEMS} />
    </>
  );
}
