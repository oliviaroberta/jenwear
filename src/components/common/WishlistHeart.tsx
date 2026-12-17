import { Heart } from "lucide-react";
import { useWishlist } from "@/store/WishlistContext";

/**
 * Heart toggle for saving a product to the wishlist. Filled black when saved.
 * Safe inside a product link: it stops the click from opening the product.
 */
export function WishlistHeart({
  productId,
  productName,
  className = "",
  size = "md",
}: {
  productId: string;
  productName: string;
  className?: string;
  size?: "sm" | "md";
}) {
  const { has, toggle } = useWishlist();
  const saved = has(productId);
  const box = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const icon = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(productId);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      className={`inline-flex items-center justify-center rounded-full bg-background/90 text-foreground shadow-card transition-transform duration-150 active:scale-90 ${box} ${className}`}
    >
      <Heart className={`${icon} ${saved ? "fill-foreground" : ""}`} aria-hidden="true" />
    </button>
  );
}
