import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { FloatingWhatsAppButton } from "@/components/common/FloatingWhatsAppButton";
import { AnnouncementBar } from "@/components/navigation/AnnouncementBar";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { ScrollToTop } from "@/components/common/ScrollToTop";

/**
 * Shared chrome for every page: announcement, nav, content, footer, and WhatsApp.
 * On the homepage the navbar draws the announcement itself, over the hero.
 */
export function MainLayout({ children }: { children: ReactNode }) {
  const isHome = useLocation().pathname === "/";

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <ScrollToTop />
      {isHome ? null : <AnnouncementBar />}
      <Navbar />
      <main id="main" className="flex-1 section-space-bottom">
        {children}
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
