import { Clock, Heart, Sparkles, Truck, type LucideIcon } from "lucide-react";
import { businessContent } from "@/business";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { useSiteContent } from "@/store/SiteContentContext";
import type { BenefitItem } from "@/types/business";

type SectionTone = "light" | "dark";

const icons: Record<BenefitItem["icon"], LucideIcon> = {
  sparkles: Sparkles,
  heart: Heart,
  clock: Clock,
  truck: Truck,
};

export function WhyChooseUsSection({ tone = "dark" }: { tone?: SectionTone }) {
  const { content } = useSiteContent();

  return (
    <section
      className={`border-y border-border ${tone === "light" ? "bg-surface/60" : "bg-background"}`}
    >
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow={businessContent.copy.home.whyEyebrow}
          title={businessContent.copy.home.whyHeading}
          align="center"
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.whyChooseUsItems.map((benefit, index) => {
            const Icon = icons[benefit.icon];
            return (
              <FadeIn
                as="li"
                key={benefit.id}
                delay={index * 80}
                className="rounded-card border border-border bg-surface p-7"
              >
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-lg text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </FadeIn>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
