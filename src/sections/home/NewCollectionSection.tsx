import { ServiceCard } from "@/components/cards/ServiceCard";
import { TextLink } from "@/components/common/Buttons";
import { FadeIn } from "@/components/common/FadeIn";
import { ProductCardSkeleton } from "@/components/common/Skeletons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { businessContent } from "@/business";
import { useStorefrontData } from "@/store/StorefrontDataContext";

/** Newest first: launch date, then sort order, then name. */
function compareNewArrivals(
  first: { launchDate?: string; name: string; sortOrder?: number },
  second: { launchDate?: string; name: string; sortOrder?: number },
) {
  const firstDate = first.launchDate
    ? Date.parse(first.launchDate)
    : Number.NEGATIVE_INFINITY;
  const secondDate = second.launchDate
    ? Date.parse(second.launchDate)
    : Number.NEGATIVE_INFINITY;

  if (firstDate !== secondDate) {
    return secondDate - firstDate;
  }

  const firstSortOrder = first.sortOrder ?? 0;
  const secondSortOrder = second.sortOrder ?? 0;
  if (firstSortOrder !== secondSortOrder) {
    return firstSortOrder - secondSortOrder;
  }

  return first.name.localeCompare(second.name);
}

/** Up to 8 products marked as new arrivals, newest first. Hidden when there are none. */
export function NewCollectionSection() {
  const { products, isLoading } = useStorefrontData();
  const newArrivals = products
    .filter((product) => product.newArrival === true)
    .sort(compareNewArrivals)
    .slice(0, 8);

  if (!isLoading && newArrivals.length === 0) {
    return null;
  }

  return (
    <section className="bg-background py-14 sm:py-20 lg:py-24">
      <div className="container-page">
        <FadeIn>
          <SectionHeading title={businessContent.copy.home.newCollectionHeading} />
          <div className="mt-6 flex justify-center">
            <TextLink to="/shop">
              {businessContent.copy.home.newCollectionCta}
            </TextLink>
          </div>
        </FadeIn>
        <ul className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:pb-0 xl:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <li key={index} className="h-full min-w-[78%] snap-start sm:min-w-0">
                  <ProductCardSkeleton />
                </li>
              ))
            : newArrivals.map((service, index) => (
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
      </div>
    </section>
  );
}
