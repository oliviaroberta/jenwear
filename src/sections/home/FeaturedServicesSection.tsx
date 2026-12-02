import { ServiceCard } from "@/components/cards/ServiceCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TextLink } from "@/components/common/Buttons";
import { FadeIn } from "@/components/common/FadeIn";
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";

type SectionTone = "light" | "dark";

export function FeaturedServicesSection({
  tone = "light",
}: {
  tone?: SectionTone;
}) {
  const { content } = useSiteContent();
  const { products } = useStorefrontData();
  const featured =
    content.featuredProductCards.length > 0
      ? content.featuredProductCards.slice(0, 4)
      : products.filter((service) => service.featured).slice(0, 4);

  if (featured.length === 0) {
    return null;
  }

  return (
    <section
      className={`border-t border-border ${tone === "light" ? "bg-surface/60" : "bg-background"}`}
    >
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Featured Products" />
          <TextLink to="/services">Shop the full collection</TextLink>
        </div>
        <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 xl:grid-cols-4">
          {featured.map((service, index) => (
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
