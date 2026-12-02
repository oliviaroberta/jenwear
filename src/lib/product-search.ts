import type { ServiceItem } from "@/types/business";

function normalizeSearchText(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function normalizeProductSearchQuery(query: string) {
  return normalizeSearchText(query);
}

export function matchesProductSearch(service: ServiceItem, query: string) {
  const normalizedQuery = normalizeProductSearchQuery(query);
  if (!normalizedQuery) {
    return true;
  }

  const haystack = normalizeSearchText(
    [
      service.name,
      service.category || "",
      service.description,
      service.searchText || "",
    ].join(" "),
  );

  return haystack.includes(normalizedQuery);
}

export function searchProducts<T extends ServiceItem>(
  products: T[],
  query: string,
) {
  const normalizedQuery = normalizeProductSearchQuery(query);
  if (!normalizedQuery) {
    return [];
  }

  return products.filter((product) =>
    matchesProductSearch(product, normalizedQuery),
  );
}
