/** Placeholder product card shown while the catalogue loads. Subtle, no spinner. */
export function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col items-center text-center" aria-hidden="true">
      <div className="aspect-[4/5] w-full animate-pulse bg-placeholder" />
      <div className="mt-5 h-5 w-3/5 animate-pulse bg-placeholder" />
      <div className="mt-3 h-7 w-2/5 animate-pulse rounded-full bg-placeholder" />
    </div>
  );
}

/** Placeholder category tile shown while the catalogue loads. */
export function CategoryTileSkeleton() {
  return <div className="aspect-[4/5] w-full animate-pulse bg-placeholder" aria-hidden="true" />;
}
