import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  fetchStorefrontCatalog,
  type StorefrontCategory,
  type StorefrontProduct,
} from "@/lib/sanity/storefront";

type StorefrontDataContextValue = {
  products: StorefrontProduct[];
  categories: string[];
  categoryCards: StorefrontCategory[];
  isLoading: boolean;
  error: string | null;
  usingFallback: boolean;
};

const StorefrontDataContext = createContext<StorefrontDataContextValue | null>(
  null,
);

function uniqueCategories(categories: StorefrontCategory[]) {
  const seen = new Set<string>();

  return categories.filter((category) => {
    const key = (category.slug || category.name).trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function StorefrontDataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<StorefrontProduct[]>([]);
  const [categoryCards, setCategoryCards] = useState<StorefrontCategory[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const catalog = await fetchStorefrontCatalog();
        if (!active) return;

        const nextCategoryCards = uniqueCategories(
          catalog.categories.filter((category) => Boolean(category.image)),
        );
        const nextCategories = [
          "All",
          ...nextCategoryCards.map((category) => category.name),
        ];
        setProducts(catalog.products);
        setCategoryCards(nextCategoryCards);
        setCategories(nextCategories);
        setUsingFallback(false);
      } catch (loadError) {
        if (!active) return;
        setProducts([]);
        setCategoryCards([]);
        setCategories(["All"]);
        setUsingFallback(false);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load products from Sanity.",
        );
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    void load();

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      products,
      categories,
      categoryCards,
      isLoading,
      error,
      usingFallback,
    }),
    [products, categories, categoryCards, isLoading, error, usingFallback],
  );

  return (
    <StorefrontDataContext.Provider value={value}>
      {children}
    </StorefrontDataContext.Provider>
  );
}

export function useStorefrontData() {
  const context = useContext(StorefrontDataContext);
  if (!context) {
    throw new Error(
      "useStorefrontData must be used within a StorefrontDataProvider.",
    );
  }
  return context;
}
