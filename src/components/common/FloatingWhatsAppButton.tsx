import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { useSiteContent } from "@/store/SiteContentContext";

export function FloatingWhatsAppButton() {
  const { config } = useSiteContent();

  return (
    <a
      href={whatsappLink(config.whatsappMessage, config.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${config.businessName} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card transition-all duration-200 hover:bg-primary-hover hover:shadow-hover sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
