import { matchesProductSearch } from "@/lib/product-search";
import type { ServiceItem } from "@/types/business";

/**
 * Shop filters. Every filter lives in the URL, so links and the back button work:
 * ?category=dresses&size=M,L&min=100&max=400&instock=1&sale=1&sort=price-asc&search=...
 */

export const SORT_OPTIONS = [
  { value: "newest", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export type ShopFilters = {
  /** Category name as shown on the site, or "" for all categories. */
  category: string;
  /** Selected sizes, normalised to upper case. */
  sizes: string[];
  /** Selected shade names (beauty products). */
  shades: string[];
  min: number | null;
  max: number | null;
  inStock: boolean;
  onSale: boolean;
  search: string;
  sort: SortValue;
};

export type PriceRange = { label: string; min: number | null; max: number | null };

const SIZE_ORDER = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "2XL", "3XL"];

export function normalizeSize(size: string) {
  return size.trim().toUpperCase();
}

/** Reads the filters from the URL. Unknown or invalid values are ignored. */
export function parseShopFilters(params: URLSearchParams, categoryNames: string[]): ShopFilters {
  const categoryParam = (params.get("category") || "").trim().toLowerCase();
  const category =
    categoryNames.find((name) => name.trim().toLowerCase() === categoryParam) || "";

  const sizes = Array.from(
    new Set(
      (params.get("size") || "")
        .split(",")
        .map(normalizeSize)
        .filter(Boolean),
    ),
  );

  const parseAmount = (value: string | null) => {
    if (value === null || value.trim() === "") return null;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : null;
  };

  const shades = Array.from(
    new Set(
      (params.get("shade") || "")
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean),
    ),
  );

  const sortParam = params.get("sort");
  const sort: SortValue = SORT_OPTIONS.some((option) => option.value === sortParam)
    ? (sortParam as SortValue)
    : "newest";

  return {
    category,
    sizes,
    shades,
    min: parseAmount(params.get("min")),
    max: parseAmount(params.get("max")),
    inStock: params.get("instock") === "1",
    onSale: params.get("sale") === "1",
    search: (params.get("search") || "").trim(),
    sort,
  };
}

/** True when any product filter (category, size, price, stock, sale) is set. Sort and search are not counted. */
export function hasActiveFilters(filters: ShopFilters) {
  return Boolean(
    filters.category ||
      filters.sizes.length ||
      filters.shades.length ||
      filters.min !== null ||
      filters.max !== null ||
      filters.inStock ||
      filters.onSale,
  );
}

/**
 * Applies the filters and the sort. `ignoreCategory` is used for the category counts in the sidebar,
 * so each category shows how many pieces it would give with the other filters applied.
 */
export function applyShopFilters(
  products: ServiceItem[],
  filters: ShopFilters,
  options: { ignoreCategory?: boolean } = {},
) {
  const search = filters.search.toLowerCase();

  const matching = products.filter((product) => {
    if (
      !options.ignoreCategory &&
      filters.category &&
      (product.category || "").trim().toLowerCase() !== filters.category.trim().toLowerCase()
    ) {
      return false;
    }
    if (filters.sizes.length) {
      const productSizes = (product.sizes || []).map((entry) => normalizeSize(entry.size));
      if (!filters.sizes.some((size) => productSizes.includes(size))) return false;
    }
    if (filters.shades.length) {
      const productShades = (product.shades || []).map((shade) => shade.name.toLowerCase());
      if (!filters.shades.some((name) => productShades.includes(name.toLowerCase()))) return false;
    }
    if (filters.min !== null && product.amount < filters.min) return false;
    if (filters.max !== null && product.amount > filters.max) return false;
    if (filters.inStock && product.inStock === false) return false;
    if (filters.onSale && product.onSale !== true) return false;
    if (search && !matchesProductSearch(product, search)) return false;
    return true;
  });

  if (filters.sort === "price-asc") return [...matching].sort((a, b) => a.amount - b.amount);
  if (filters.sort === "price-desc") return [...matching].sort((a, b) => b.amount - a.amount);
  return sortNewest(matching);
}

/** Newest first by launch date. Products without a launch date keep their order at the end. */
function sortNewest(list: ServiceItem[]) {
  return [...list].sort((first, second) => {
    const a = first.launchDate ? Date.parse(first.launchDate) : Number.NEGATIVE_INFINITY;
    const b = second.launchDate ? Date.parse(second.launchDate) : Number.NEGATIVE_INFINITY;
    return b - a;
  });
}

/** Sizes in a sensible order: XS to XXL first, then numbers in order, then anything else. */
export function sortSizes(sizes: string[]) {
  const unique = Array.from(new Set(sizes.map(normalizeSize).filter(Boolean)));
  return unique.sort((a, b) => {
    const indexA = SIZE_ORDER.indexOf(a);
    const indexB = SIZE_ORDER.indexOf(b);
    if (indexA !== -1 || indexB !== -1) {
      return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
    }
    const numberA = Number(a);
    const numberB = Number(b);
    const aIsNumber = !Number.isNaN(numberA);
    const bIsNumber = !Number.isNaN(numberB);
    if (aIsNumber && bIsNumber) return numberA - numberB;
    if (aIsNumber) return -1;
    if (bIsNumber) return 1;
    return a.localeCompare(b);
  });
}

/**
 * Three price ranges cut at the actual prices: the product prices are split into thirds,
 * and each cut is rounded to the nearest 50. Returns none when there are too few prices to split.
 */
export function buildPriceRanges(amounts: number[]): PriceRange[] {
  const values = amounts
    .filter((amount) => Number.isFinite(amount) && amount >= 0)
    .sort((a, b) => a - b);
  if (values.length < 2 || values[0] === values[values.length - 1]) return [];

  const at = (fraction: number) =>
    values[Math.min(values.length - 1, Math.floor(fraction * (values.length - 1)))] ?? 0;
  const roundCut = (value: number) => Math.max(50, Math.round(value / 50) * 50);

  const cuts = Array.from(new Set([roundCut(at(1 / 3)), roundCut(at(2 / 3))])).filter(
    (cut) => cut > (values[0] ?? 0) && cut < (values[values.length - 1] ?? 0),
  );
  if (cuts.length === 0) return [];

  const ranges: PriceRange[] = [{ label: `Under ${cuts[0]}`, min: null, max: cuts[0] ?? null }];
  for (let index = 0; index < cuts.length - 1; index++) {
    const from = cuts[index] ?? 0;
    const to = cuts[index + 1] ?? 0;
    ranges.push({ label: `${from}–${to}`, min: from, max: to });
  }
  const last = cuts[cuts.length - 1] ?? 0;
  ranges.push({ label: `${last}+`, min: last, max: null });
  return ranges;
}

/** A readable price label for the active chip: "GH₵ 100–400", "From GH₵ 400" or "Up to GH₵ 200". */
export function priceLabel(min: number | null, max: number | null) {
  if (min !== null && max !== null) return `GH₵ ${min}–${max}`;
  if (min !== null) return `From GH₵ ${min}`;
  if (max !== null) return `Up to GH₵ ${max}`;
  return "";
}
