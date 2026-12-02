import { FadeIn } from "@/components/common/FadeIn";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TextLink } from "@/components/common/Buttons";
import { useStorefrontData } from "@/store/StorefrontDataContext";

type SectionTone = "light" | "dark";

export function ShopCategoriesSection({
  tone = "light",
}: {
  tone?: SectionTone;
}) {
  const { categoryCards } = useStorefrontData();
  const displayCategories = categoryCards;

  if (displayCategories.length === 0) {
    return null;
  }

  return (
    <section
      className={`border-t border-border ${tone === "light" ? "bg-surface/60" : "bg-background"}`}
    >
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Shop by Category" />
          <TextLink to="/services">View all products</TextLink>
        </div>
        <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 xl:grid-cols-4">
          {displayCategories.map((category, index) => (
            <FadeIn
              as="li"
              key={category.id}
              delay={index * 90}
              className="h-full min-w-[78%] snap-start sm:min-w-0"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-hover">
                <div className="overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="aspect-[4/4.8] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="eyebrow">{category.name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                  <TextLink
                    to={`/services?category=${encodeURIComponent(category.name)}`}
                    className="mt-auto pt-5"
                  >
                    Shop {category.name}
                  </TextLink>
                </div>
              </article>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
