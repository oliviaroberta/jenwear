import { businessConfig, businessContent } from "@/business";
import { FadeIn } from "@/components/common/FadeIn";

export function AboutValuesSection() {
  const copy = businessContent.copy.about;

  return (
    <section className="border-y border-border bg-surface/60">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <FadeIn>
            <div className="mx-auto max-w-sm rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
              <img
                src={businessConfig.logo}
                alt={`${businessConfig.businessName} logo`}
                loading="lazy"
                className="mx-auto w-full max-w-[220px] object-contain sm:max-w-[260px]"
              />
            </div>
          </FadeIn>

          <FadeIn>
            <p className="eyebrow">{copy.valuesEyebrow}</p>
            <h2 className="mt-4 text-3xl leading-tight text-foreground sm:text-4xl">
              {copy.valuesHeading}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {copy.valuesText}
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
