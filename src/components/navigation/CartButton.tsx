import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/store/CartContext";

export function CartButton({ className = "" }: { className?: string }) {
  const { itemCount } = useCart();

  return (
    <Link
      to="/cart"
      aria-label={`View cart${itemCount ? ` with ${itemCount} item${itemCount === 1 ? "" : "s"}` : ""}`}
      className={`relative inline-flex h-11 w-11 items-center justify-center text-foreground transition-colors duration-200 hover:text-accent-text ${className}`}
    >
      <ShoppingBag className="h-5 w-5" aria-hidden="true" />
      {itemCount > 0 ? (
        <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-foreground">
          {itemCount}
        </span>
      ) : null}
    </Link>
  );
}
