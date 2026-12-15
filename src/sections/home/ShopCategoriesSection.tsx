import { Link } from "react-router-dom";
import { CategoryTileSkeleton } from "@/components/common/Skeletons";
import { FadeIn } from "@/components/common/FadeIn";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";

/**
 * Category tiles. Shows the clothing types picked in Sanity (Home page > Clothing types to show),
 * in that order. With none picked, shows every category in its sort order. Hidden when there are none.
 */
export function ShopCategoriesSection() {
  const { content } = useSiteContent();
  const { categoryCards: allCategories, isLoading } = useStorefrontData();
  const featuredCategories = content.featuredCategoryCards;
  const categoryCards = (
    featuredCategories.length > 0 ? featuredCategories : allCategories
  ).filter((category) => Boolean(category.image));

  if (!isLoading && categoryCards.length === 0) {
    return null;
  }

  return (
    <section className="bg-background section-space">
      <div className="container-page">
        <FadeIn>
          <SectionHeading title="Shop by Category" />
        </FadeIn>
        <ul className="mt-6 sm:mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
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
