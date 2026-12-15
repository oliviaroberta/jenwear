import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/store/CartContext";

/** "light" is used over the homepage hero (white icon). The count badge stays nude in both tones. */
export function CartButton({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const { itemCount } = useCart();
  const toneClass =
    tone === "light"
      ? "text-white hover:text-white/80"
      : "text-foreground hover:text-primary-hover";

  return (
    <Link
      to="/cart"
      aria-label={`View cart${itemCount ? ` with ${itemCount} item${itemCount === 1 ? "" : "s"}` : ""}`}
      className={`relative inline-flex h-11 w-11 items-center justify-center transition-colors duration-200 ${toneClass} ${className}`}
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
