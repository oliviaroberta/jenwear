import { whatsappLink } from "@/lib/whatsapp";
import { useSiteContent } from "@/store/SiteContentContext";
import { WhatsAppGlyph } from "./SocialIcons";

/**
 * Floating chat button on every page: WhatsApp green circle with the white logo.
 * Bottom-right. On phones and tablets it sits just above the bottom bar; on desktop 24px from the edges. Hidden until a WhatsApp number is set,
 * because a link without a number would go nowhere.
 */
export function FloatingWhatsAppButton() {
  const { config } = useSiteContent();

  if (!config.whatsapp || config.whatsapp.startsWith("TODO")) {
    return null;
  }

  return (
    <a
      href={whatsappLink(config.whatsappMessage, config.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Jenwear on WhatsApp"
      className="fixed bottom-[calc(76px+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition-all duration-200 hover:scale-105 hover:bg-[#1EBE5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accentText focus-visible:ring-offset-2 sm:right-6 lg:bottom-6"
    >
      <WhatsAppGlyph className="h-7 w-7 text-white" />
    </a>
  );
}
