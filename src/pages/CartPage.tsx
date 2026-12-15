import { Trash2 } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { CartSummary } from "@/components/common/CartSummary";
import { QuantitySelector } from "@/components/common/QuantitySelector";
import { formatGhs } from "@/lib/currency";
import { useCart } from "@/store/CartContext";

export function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <>
      <PageHeader
        eyebrow="Cart"
        title="Review your selection"
        description="Adjust quantities, remove products, and continue to secure checkout when you're ready."
      />

      <section className="container-page section-space">
        {items.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            description="Browse the collection and add products to start your checkout."
          />
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-card border border-border bg-surface shadow-card">
              <ul className="divide-y divide-border">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="grid gap-5 p-5 sm:grid-cols-[120px_1fr_auto] sm:items-center sm:p-6"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-28 w-full rounded-image object-cover sm:w-[120px]"
                    />
                    <div>
                      <p className="eyebrow">{item.product.category}</p>
                      <h2 className="mt-2 text-2xl text-foreground">
                        {item.product.name}
                      </h2>
                      {item.size ? <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">Size {item.size}</p> : null}
                      {item.shade ? <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">Shade {item.shade}</p> : null}
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.product.description}
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        {item.product.onSale && item.product.originalPrice ? (
                          <span className="text-sm font-medium text-muted-foreground line-through">
                            {item.product.originalPrice}
                          </span>
                        ) : null}
                        <p className="font-semibold text-foreground">
                          {item.product.price}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4 sm:items-end">
                      <QuantitySelector
                        value={item.quantity}
                        onDecrease={() =>
                          updateQuantity(item.key, item.quantity - 1)
                        }
                        onIncrease={() =>
                          updateQuantity(item.key, item.quantity + 1)
                        }
                        label={item.product.name}
                      />
                      <p className="font-semibold text-foreground">
                        {formatGhs(item.lineTotal)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <CartSummary items={items} subtotal={subtotal} />
              <PrimaryButton to="/checkout" fullWidth>
                Proceed to Checkout
              </PrimaryButton>
              <SecondaryButton to="/shop" fullWidth>
                Continue Shopping
              </SecondaryButton>
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="mt-8 text-center">
            <PrimaryButton to="/shop">Browse Products</PrimaryButton>
          </div>
        ) : null}
      </section>
    </>
  );
}
