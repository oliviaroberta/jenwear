import { Clock, Heart, Sparkles, Truck, type LucideIcon } from "lucide-react";
import { FadeIn } from "@/components/common/FadeIn";
import { FeatureColumns } from "@/components/common/FeatureColumns";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useSiteContent } from "@/store/SiteContentContext";
import type { BenefitItem } from "@/types/business";

const icons: Record<BenefitItem["icon"], LucideIcon> = {
  sparkles: Sparkles,
  heart: Heart,
  clock: Clock,
  truck: Truck,
};

export function WhyChooseUsSection() {
  const { content } = useSiteContent();

  return (
    <section className="bg-background section-space">
      <div className="container-page">
        <FadeIn>
          <SectionHeading
            eyebrow={content.copy.home.whyEyebrow}
            title={content.copy.home.whyHeading}
          />
          <FeatureColumns
            items={content.whyChooseUsItems.map((benefit) => {
              const Icon = icons[benefit.icon];
              return {
                key: benefit.id,
                marker: <Icon className="h-4 w-4" aria-hidden="true" />,
                title: benefit.title,
                description: benefit.description,
              };
            })}
          />
        </FadeIn>
      </div>
    </section>
  );
}
