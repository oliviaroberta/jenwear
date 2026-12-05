import { ServiceCard } from "@/components/cards/ServiceCard";
import { SecondaryButton } from "@/components/common/Buttons";
import { FadeIn } from "@/components/common/FadeIn";
import { ProductCardSkeleton } from "@/components/common/Skeletons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";

/** Up to 4 products from Sanity marked as featured. Hidden when there are none. */
export function FeaturedServicesSection() {
  const { content } = useSiteContent();
  const { products, isLoading } = useStorefrontData();
  const featured =
    content.featuredProductCards.length > 0
      ? content.featuredProductCards.slice(0, 4)
      : products.filter((product) => product.featured).slice(0, 4);

  if (!isLoading && featured.length === 0) {
    return null;
  }

  return (
    <section className="bg-background section-space">
      <div className="container-page">
        <FadeIn>
          <SectionHeading title="Featured" />
        </FadeIn>
        <ul className="mt-6 sm:mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 xl:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <li key={index} className="h-full min-w-[78%] snap-start sm:min-w-0">
                  <ProductCardSkeleton />
                </li>
              ))
            : featured.map((service, index) => (
                <FadeIn
                  as="li"
                  key={service.id}
                  delay={index * 90}
                  className="h-full min-w-[78%] snap-start sm:min-w-0"
                >
                  <ServiceCard service={service} />
                </FadeIn>
              ))}
        </ul>
        <div className="mt-6 sm:mt-8 flex justify-center">
          <SecondaryButton to="/shop">Shop all</SecondaryButton>
        </div>
      </div>
    </section>
  );
}
