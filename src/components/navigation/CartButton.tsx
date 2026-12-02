import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/store/CartContext";

export function CartButton({ className = "" }: { className?: string }) {
  const { itemCount } = useCart();

  return (
    <Link
      to="/cart"
      aria-label={`View cart${itemCount ? ` with ${itemCount} item${itemCount === 1 ? "" : "s"}` : ""}`}
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-button border border-border bg-surface/90 text-foreground shadow-card/30 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-card ${className}`}
    >
      <ShoppingBag className="h-5 w-5" aria-hidden="true" />
      {itemCount > 0 ? (
        <span className="absolute -right-1.5 -top-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-accent px-1.5 py-0.5 text-[0.65rem] font-semibold text-primary-foreground">
          {itemCount}
        </span>
      ) : null}
    </Link>
  );
}
