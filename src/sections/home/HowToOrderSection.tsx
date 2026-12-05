import { FadeIn } from "@/components/common/FadeIn";
import { FeatureColumns } from "@/components/common/FeatureColumns";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useSiteContent } from "@/store/SiteContentContext";

export function HowToOrderSection() {
  const { content } = useSiteContent();

  return (
    <section className="bg-background section-space">
      <div className="container-page">
        <FadeIn>
          <SectionHeading
            eyebrow={content.copy.home.howToOrderEyebrow}
            title={content.copy.home.howToOrderHeading}
            description={content.copy.home.howToOrderDescription}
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
