import { Trash2 } from "lucide-react";
import { formatGhs } from "@/lib/currency";
import { QuantitySelector } from "@/components/common/QuantitySelector";
import type { CartLine } from "@/store/CartContext";
import { useSiteContent } from "@/store/SiteContentContext";

export function CartSummary({
  items,
  subtotal,
  onUpdateQuantity,
  onRemoveItem,
}: {
  items: CartLine[];
  subtotal: number;
  onUpdateQuantity?: (productId: string, quantity: number) => void;
  onRemoveItem?: (productId: string) => void;
}) {
  // The same delivery fee the checkout server charges (Sanity: Site settings > Checkout).
  const { config } = useSiteContent();
  const deliveryFee = items.length > 0 ? config.deliveryFee : 0;

  return (
    <div className="rounded-card border border-border bg-surface p-6 shadow-card">
      <h2 className="text-2xl text-foreground">Order Summary</h2>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li
            key={item.key}
            className="flex items-start gap-4 border-b border-border pb-4 last:border-b-0 last:pb-0"
          >
            <img
              src={item.product.image}
              alt={item.product.name}
              className="h-18 w-18 rounded-image object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="font-medium text-foreground">{item.product.name}</p>
              {item.size ? <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">Size {item.size}</p> : null}
              {item.shade ? <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">Shade {item.shade}</p> : null}
              <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span>{item.quantity} x</span>
                {item.product.onSale && item.product.originalPrice ? (
                  <span className="line-through">
                    {item.product.originalPrice}
                  </span>
                ) : null}
                <span>{item.product.price}</span>
              </div>
              {onUpdateQuantity ? (
                <div className="mt-3 flex items-center gap-3">
                  <QuantitySelector
                    compact
                    value={item.quantity}
                    onDecrease={() =>
                      onUpdateQuantity(item.key, item.quantity - 1)
                    }
                    onIncrease={() =>
                      onUpdateQuantity(item.key, item.quantity + 1)
                    }
                    label={item.product.name}
                  />
                  {onRemoveItem ? (
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-foreground/75 transition-colors hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
            <p className="text-sm font-semibold text-foreground">
              {formatGhs(item.lineTotal)}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-3 border-t border-border pt-5">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Subtotal</span>
          <span>{formatGhs(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Delivery</span>
          <span>{deliveryFee > 0 ? formatGhs(deliveryFee) : "Free"}</span>
        </div>
        <div className="flex items-center justify-between text-base font-semibold text-foreground">
          <span>Total</span>
          <span>{formatGhs(subtotal + deliveryFee)}</span>
        </div>
      </div>
    </div>
  );
}
