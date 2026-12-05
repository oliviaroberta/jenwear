import { Link } from "react-router-dom";
import { CategoryTileSkeleton } from "@/components/common/Skeletons";
import { FadeIn } from "@/components/common/FadeIn";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useStorefrontData } from "@/store/StorefrontDataContext";

/** Category tiles from Sanity. 2 per row on phones, 4 on desktop. Hidden when there are none. */
export function ShopCategoriesSection() {
  const { categoryCards, isLoading } = useStorefrontData();

  if (!isLoading && categoryCards.length === 0) {
    return null;
  }

  return (
    <section className="bg-background py-14 sm:py-20 lg:py-24">
      <div className="container-page">
        <FadeIn>
          <SectionHeading title="Shop by Category" />
        </FadeIn>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <li key={index}>
                  <CategoryTileSkeleton />
                </li>
              ))
            : categoryCards.map((category, index) => (
                <FadeIn as="li" key={category.id} delay={index * 90}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(category.name)}`}
                    className="group relative block overflow-hidden bg-placeholder"
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-4 left-1/2 inline-flex w-[80%] -translate-x-1/2 items-center justify-center border border-accent bg-background px-2 py-2 text-center font-heading text-[1.05rem] font-semibold leading-tight text-foreground sm:bottom-7 sm:w-auto sm:min-w-[60%] sm:px-6 sm:py-3 sm:text-[1.5rem]">
                      {category.name}
                    </span>
                  </Link>
                </FadeIn>
              ))}
        </ul>
      </div>
    </section>
  );
}
