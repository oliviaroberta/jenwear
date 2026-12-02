import { businessConfig } from "@/business";

/** Formats an amount stored in minor units (pesewas for GHS) for display. */
export function formatGhs(amount: number): string {
  return new Intl.NumberFormat(businessConfig.currency.locale, {
    style: "currency",
    currency: businessConfig.currency.code,
    minimumFractionDigits: 2,
  }).format(amount / 100);
}
