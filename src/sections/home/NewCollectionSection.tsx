import { businessContent } from "@/business";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { TextLink } from "@/components/common/Buttons";
import { FadeIn } from "@/components/common/FadeIn";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useStorefrontData } from "@/store/StorefrontDataContext";

type SectionTone = "light" | "dark";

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

export function NewCollectionSection({
  tone = "dark",
}: {
  tone?: SectionTone;
}) {
  const { products } = useStorefrontData();
  const newArrivals = products
    .filter((product) => product.newArrival === true)
    .sort(compareNewArrivals)
    .slice(0, 8);

  if (newArrivals.length === 0) {
    return null;
  }

  return (
    <section
      className={`border-t border-border ${tone === "light" ? "bg-surface/60" : "bg-background"}`}
    >
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={businessContent.copy.home.newCollectionEyebrow}
            title={businessContent.copy.home.newCollectionHeading}
            description={businessContent.copy.home.newCollectionDescription}
          />
          <TextLink to="/services?collection=new">
            {businessContent.copy.home.newCollectionCta}
          </TextLink>
        </div>
        <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 xl:grid-cols-4">
          {newArrivals.map((service, index) => (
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
