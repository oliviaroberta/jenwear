import type { ReactNode } from "react";
import { FloatingWhatsAppButton } from "@/components/common/FloatingWhatsAppButton";
import { BottomNav } from "@/components/navigation/BottomNav";
import { ShopTopBar } from "@/components/navigation/ShopTopBar";
import { Footer } from "@/components/navigation/Footer";
import { ScrollToTop } from "@/components/common/ScrollToTop";

/**
 * Shared chrome for every page, app style: a sticky top bar (logo, search, wishlist),
 * the page, the footer, and on phones a fixed bottom bar. The page is padded at the bottom on
 * phones so the bottom bar never covers the footer.
 */
export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background pb-[calc(64px+env(safe-area-inset-bottom))] lg:pb-0">
      <ScrollToTop />
      <ShopTopBar />
      <main id="main" className="flex-1 section-space-bottom">
        {children}
      </main>
      <Footer />
      <BottomNav />
      <FloatingWhatsAppButton />
    </div>
  );
}
