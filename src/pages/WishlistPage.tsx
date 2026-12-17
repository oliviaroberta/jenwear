import { Heart } from "lucide-react";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { PrimaryButton } from "@/components/common/Buttons";
import { ProductCardSkeleton } from "@/components/common/Skeletons";
import { useStorefrontData } from "@/store/StorefrontDataContext";
import { useWishlist } from "@/store/WishlistContext";

/** Products saved with the heart icon, newest saved first. Kept in this browser only. */
export function WishlistPage() {
  const { products, isLoading } = useStorefrontData();
  const { ids } = useWishlist();
  const saved = ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <section className="container-page pt-6 sm:pt-8">
      <h1 className="font-heading text-[2rem] font-semibold text-foreground sm:text-[2.5rem]">
        Wishlist
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {saved.length} saved {saved.length === 1 ? "product" : "products"} · saved on this device
      </p>

      {isLoading && ids.length > 0 ? (
        <ul className="mt-6 grid grid-cols-2 gap-x-2.5 gap-y-5 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
          {Array.from({ length: Math.min(ids.length, 8) }).map((_, index) => (
            <li key={index}>
              <ProductCardSkeleton />
            </li>
          ))}
        </ul>
      ) : saved.length === 0 ? (
        <div className="mx-auto max-w-md py-16 text-center">
          <Heart className="mx-auto h-10 w-10 text-accent" aria-hidden="true" />
          <h2 className="mt-4 font-heading text-[1.75rem] font-semibold text-foreground">
            Nothing saved yet
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tap the heart on any product to save it here.
          </p>
          <div className="mt-8">
            <PrimaryButton to="/">Start shopping</PrimaryButton>
          </div>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-x-2.5 gap-y-5 md:grid-cols-3 md:gap-x-4 md:gap-y-7 lg:grid-cols-4">
          {saved.map((product) => (
            <li key={product.id} className="h-full">
              <ServiceCard service={product} variant="feed" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
