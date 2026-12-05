import { businessContent } from "@/business";
import { FadeIn } from "@/components/common/FadeIn";
import { FeatureColumns } from "@/components/common/FeatureColumns";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useSiteContent } from "@/store/SiteContentContext";

export function HowToOrderSection() {
  const { content } = useSiteContent();

  return (
    <section className="bg-background py-14 sm:py-20 lg:py-24">
      <div className="container-page">
        <FadeIn>
          <SectionHeading
            eyebrow={businessContent.copy.home.howToOrderEyebrow}
            title={businessContent.copy.home.howToOrderHeading}
            description={businessContent.copy.home.howToOrderDescription}
          />
          <FeatureColumns
            connect
            items={content.howToOrderSteps.map((step, index) => ({
              key: step.title,
              marker: String(index + 1).padStart(2, "0"),
              title: step.title,
              description: step.description,
            }))}
          />
        </FadeIn>
      </div>
    </section>
  );
}
