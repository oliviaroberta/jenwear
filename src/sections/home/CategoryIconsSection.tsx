import { CategoryIcon } from "@/components/common/CategoryIcon";
import { FadeIn } from "@/components/common/FadeIn";
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";

/**
 * Desktop homepage: a centred row of round category icons, each linking to the shop filtered to it.
 * Shows the clothing types picked in Sanity (in that order), or every category when none are picked.
 * Ends with a "View all" icon. Hidden when there are no categories.
 */
export function CategoryIconsSection() {
  const { content } = useSiteContent();
  const { categoryCards: allCategories, isLoading } = useStorefrontData();
  const categories =
    content.featuredCategoryCards.length > 0
      ? content.featuredCategoryCards
      : allCategories;

  if (!isLoading && categories.length === 0) {
    return null;
  }

  return (
    <section className="bg-background section-space">
      <div className="container-page">
        <FadeIn>
          <ul className="flex flex-wrap items-start justify-center gap-x-8 gap-y-6">
            {categories.map((category) => (
              <li key={category.id}>
                <CategoryIcon
                  name={category.name}
                  image={category.image}
                  size="home"
                  to={`/shop?category=${encodeURIComponent(category.name)}`}
                />
              </li>
            ))}
            <li>
              <CategoryIcon name="View all" monogram size="home" to="/shop" />
            </li>
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
