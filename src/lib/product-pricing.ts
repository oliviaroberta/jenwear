import { businessConfig } from "@/business";

export function formatPriceCedis(price?: number) {
  const numericPrice =
    typeof price === "number" && Number.isFinite(price) ? price : 0;
  return {
    amount: Math.round(numericPrice * 100),
    label: `${businessConfig.currency.code} ${numericPrice.toFixed(2)}`,
  };
}

export function resolveEffectivePrice(
  price?: number,
  onSale?: boolean,
  salePrice?: number,
) {
  const regular = formatPriceCedis(price);
  const validSale =
    onSale === true &&
    typeof salePrice === "number" &&
    Number.isFinite(salePrice) &&
    salePrice >= 0 &&
    salePrice <
      (typeof price === "number" && Number.isFinite(price) ? price : 0);

  if (!validSale) {
    return {
      amount: regular.amount,
      label: regular.label,
      onSale: false,
    };
  }

  const sale = formatPriceCedis(salePrice);

  return {
    amount: sale.amount,
    label: sale.label,
    onSale: true,
    originalAmount: regular.amount,
    originalLabel: regular.label,
  };
}
