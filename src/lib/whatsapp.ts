import { businessConfig, businessContent } from "@/business";
import { buildWhatsAppUrl } from "@/lib/site-settings";

/** Builds a properly encoded WhatsApp deep link with a pre-filled message. */
export function whatsappLink(
  message?: string,
  phoneNumber = businessConfig.whatsapp,
): string {
  const text = message?.trim() || businessConfig.whatsappMessage;
  return buildWhatsAppUrl(phoneNumber, text);
}

/** Enquiry link for a specific product. */
export function serviceEnquiryLink(
  name: string,
  custom?: string,
  phoneNumber?: string,
): string {
  return whatsappLink(
    custom || businessContent.copy.product.orderMessage(name),
    phoneNumber,
  );
}
