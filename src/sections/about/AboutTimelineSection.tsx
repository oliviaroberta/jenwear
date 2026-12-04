import {
  Gem,
  Heart,
  Sparkles,
  Stars,
  Watch,
  type LucideIcon,
} from "lucide-react";
import { businessContent } from "@/business";
import { FadeIn } from "@/components/common/FadeIn";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { OfferIcon } from "@/types/business";

const icons: Record<OfferIcon, LucideIcon> = {
  sparkles: Sparkles,
  heart: Heart,
  watch: Watch,
  stars: Stars,
  gem: Gem,
};

export function AboutTimelineSection() {
  const copy = businessContent.copy.about;

  return (
    <section className="bg-secondary">
      <div className="container-page py-16 sm:py-20 lg:py-24">
      <SectionHeading eyebrow={copy.offersEyebrow} title={copy.offersHeading} />

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
        {copy.offers.map((offer, index) => {
          const Icon = icons[offer.icon];

          return (
            <FadeIn
              as="li"
              key={`${offer.title}-${index}`}
              delay={index * 70}
              className="rounded-card border border-border bg-surface p-6 shadow-card"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-nude text-accent">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg leading-tight text-foreground">
                {offer.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {offer.description}
              </p>
            </FadeIn>
          );
        })}
      </ul>
      </div>
    </section>
  );
}
