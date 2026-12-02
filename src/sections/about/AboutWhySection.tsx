import { CheckCircle2 } from "lucide-react";
import { businessContent } from "@/business";
import { FadeIn } from "@/components/common/FadeIn";
import { SectionHeading } from "@/components/common/SectionHeading";

export function AboutWhySection() {
  const copy = businessContent.copy.about;

  return (
    <section className="border-t border-border bg-surface/60">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <SectionHeading eyebrow={copy.whyEyebrow} title={copy.whyHeading} />

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {copy.whyReasons.map((reason, index) => (
            <FadeIn
              as="li"
              key={`${reason.title}-${index}`}
              delay={index * 80}
              className="rounded-card border border-border bg-surface p-7 shadow-card"
            >
              <CheckCircle2
                className="h-5 w-5 text-accent"
                aria-hidden="true"
              />
              <h3 className="mt-5 text-xl text-foreground">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
