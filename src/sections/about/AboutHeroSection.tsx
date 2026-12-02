import { businessContent } from "@/business";
import { FadeIn } from "@/components/common/FadeIn";

export function AboutHeroSection() {
  const copy = businessContent.copy.about;

  return (
    <section className="hero-blend border-b border-border">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <FadeIn>
            <p className="eyebrow">{copy.heroEyebrow}</p>
            <h1 className="mt-4 text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              {copy.heroHeading}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {copy.heroText}
            </p>
          </FadeIn>

          <FadeIn>
            <div className="overflow-hidden rounded-image border border-border bg-surface shadow-card">
              <img
                src={businessContent.hero.image}
                alt={copy.heroImageAlt}
                loading="lazy"
                className="aspect-[4/4.5] w-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
