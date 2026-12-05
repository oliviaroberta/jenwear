import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ServiceItem } from "@/types/business";
import { useStorefrontData } from "./StorefrontDataContext";

type CartEntry = {
  id: string;
  /** Chosen size. Undefined for products without sizes. */
  size?: string;
  quantity: number;
};

type CartLine = {
  /** Unique per product and size. The same product in two sizes is two lines. */
  key: string;
  product: ServiceItem;
  size?: string;
  quantity: number;
  lineTotal: number;
};

type CheckoutFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
};

type CheckoutSession = {
  reference: string;
  amount: number;
  createdAt: string;
  status: "success";
  customer: CheckoutFormValues;
  items: Array<{
    id: string;
    size?: string;
    name: string;
    quantity: number;
    amount: number;
  }>;
  payment: {
    verifiedAt: string;
    transactionId?: number | string;
    channel?: string;
  };
};

type CartContextValue = {
  items: CartLine[];
  itemCount: number;
  subtotal: number;
  addItem: (productId: string, quantity?: number, size?: string) => void;
  removeItem: (lineKey: string) => void;
  updateQuantity: (lineKey: string, quantity: number) => void;
  clearCart: () => void;
  lastCheckout: CheckoutSession | null;
  setLastCheckout: (checkout: CheckoutSession | null) => void;
};

const CART_KEY = "jenwear-cart";
const CHECKOUT_KEY = "jenwear-last-checkout";
const MIN_QUANTITY = 1;
const MAX_QUANTITY = 99;

const CartContext = createContext<CartContextValue | null>(null);

/** Stable key for a cart line: product ID, plus the size when there is one. */
export function cartLineKey(productId: string, size?: string) {
  return size ? `${productId}::${size}` : productId;
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function clampQuantity(quantity: number) {
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(quantity)));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { products } = useStorefrontData();
  const [entries, setEntries] = useState<CartEntry[]>(() =>
    readJson<CartEntry[]>(CART_KEY, []).map((entry) => ({
      ...entry,
      quantity: clampQuantity(entry.quantity),
    })),
  );
  const [lastCheckout, setLastCheckoutState] = useState<CheckoutSession | null>(
    () => readJson<CheckoutSession | null>(CHECKOUT_KEY, null),
  );

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    if (lastCheckout) {
      window.localStorage.setItem(CHECKOUT_KEY, JSON.stringify(lastCheckout));
    } else {
      window.localStorage.removeItem(CHECKOUT_KEY);
    }
  }, [lastCheckout]);

  const items = useMemo<CartLine[]>(() => {
    const lines: CartLine[] = [];

    for (const entry of entries) {
      const product = products.find((service) => service.id === entry.id);
      if (!product) continue;

      lines.push({
        key: cartLineKey(entry.id, entry.size),
        product,
        ...(entry.size ? { size: entry.size } : {}),
        quantity: entry.quantity,
        lineTotal: product.amount * entry.quantity,
      });
    }

    return lines;
  }, [entries, products]);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      items,
      itemCount,
      subtotal,
      addItem: (productId, quantity = 1, size) => {
        setEntries((current) => {
          const nextQuantity = clampQuantity(quantity);
          const key = cartLineKey(productId, size);
          const existing = current.find(
            (entry) => cartLineKey(entry.id, entry.size) === key,
          );
          if (existing) {
            return current.map((entry) =>
              cartLineKey(entry.id, entry.size) === key
                ? {
                    ...entry,
                    quantity: clampQuantity(entry.quantity + nextQuantity),
                  }
                : entry,
            );
          }
          return [
            ...current,
            {
              id: productId,
              ...(size ? { size } : {}),
              quantity: nextQuantity,
            },
          ];
        });
      },
      removeItem: (lineKey) =>
        setEntries((current) =>
          current.filter(
            (entry) => cartLineKey(entry.id, entry.size) !== lineKey,
          ),
        ),
      updateQuantity: (lineKey, quantity) =>
        setEntries((current) =>
          current.map((entry) =>
            cartLineKey(entry.id, entry.size) === lineKey
              ? { ...entry, quantity: clampQuantity(quantity) }
              : entry,
          ),
        ),
      clearCart: () => setEntries([]),
      lastCheckout,
      setLastCheckout: (checkout) => setLastCheckoutState(checkout),
    };
  }, [items, lastCheckout]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }
  return context;
}

export type { CheckoutFormValues, CheckoutSession, CartLine };
