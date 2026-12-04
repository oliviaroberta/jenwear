import { Instagram, Music2 } from "lucide-react";
import { businessConfig } from "@/business";
import { PrimaryButton } from "@/components/common/Buttons";
import { FadeIn } from "@/components/common/FadeIn";
import { PromotionalBanner } from "@/components/common/PromotionalBanner";
import { FeaturedServicesSection } from "@/sections/home/FeaturedServicesSection";
import { HowToOrderSection } from "@/sections/home/HowToOrderSection";
import { NewCollectionSection } from "@/sections/home/NewCollectionSection";
import { ShopCategoriesSection } from "@/sections/home/ShopCategoriesSection";
import { TestimonialsPreviewSection } from "@/sections/home/TestimonialsPreviewSection";
import { WhyChooseUsSection } from "@/sections/home/WhyChooseUsSection";
import { useReviewData } from "@/store/ReviewDataContext";
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";

export function HomePage() {
  type SectionTone = "light" | "dark";
  const { content, config } = useSiteContent();
  const { categoryCards, products } = useStorefrontData();
  const { reviews } = useReviewData();
  const { hero, promotion } = content;
  const socialItems = [
    { label: "Instagram", href: config.socialLinks.instagram, Icon: Instagram },
    { label: "TikTok", href: config.socialLinks.tiktok, Icon: Music2 },
  ].filter((item) => Boolean(item.href));
  const sectionTones: SectionTone[] = ["dark", "dark"];
  let sectionIndex = 0;
  const nextTone = (): SectionTone => {
    const tone = sectionTones[sectionIndex % 2] ?? "light";
    sectionIndex += 1;
    return tone;
  };

  const hasCategories = categoryCards.length > 0;
  const hasNewCollection = products.some(
    (product) => product.newArrival === true,
  );
  const hasFeaturedProducts =
    content.featuredProductCards.length > 0 ||
    products.some((product) => product.featured);
  const hasReviews = reviews.length > 0;

  const categoriesTone = hasCategories ? nextTone() : "light";
  const newCollectionTone = hasNewCollection ? nextTone() : "light";
  const featuredTone = hasFeaturedProducts ? nextTone() : "light";
  const whyTone: SectionTone = "light";
  const reviewsTone = hasReviews ? nextTone() : "light";
  const howToOrderTone: SectionTone = "light";

  return (
    <>
      <section className="hero-blend relative border-b border-border">
        {socialItems.length > 0 ? (
          <div className="pointer-events-none absolute inset-y-0 right-5 z-10 hidden items-center xl:flex">
            <div className="pointer-events-auto flex flex-col items-center gap-3">
              {socialItems.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-surface/92 text-foreground shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-hover"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        ) : null}
        <div className="container-page flex min-h-[calc(100svh-5.5rem)] items-center py-12 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <FadeIn>
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1 className="mt-4 max-w-3xl text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-7xl">
                {hero.heading}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {hero.text}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryButton to="/services">
                  {config.primaryCta.label || businessConfig.primaryCta.label}
                </PrimaryButton>
              </div>

              {hero.trustIndicators.length > 0 ? (
                <ul className="mt-10 flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {hero.trustIndicators.map((indicator) => (
                    <li
                      key={indicator}
                      className="rounded-full border border-border px-3 py-2"
                    >
                      {indicator}
                    </li>
                  ))}
                </ul>
              ) : null}
            </FadeIn>

            <FadeIn>
              <div className="mx-auto w-full max-w-md overflow-hidden rounded-image border border-border shadow-card lg:max-w-lg">
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  className="aspect-[4/4.6] w-full object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <ShopCategoriesSection tone={categoriesTone} />
      <NewCollectionSection tone={newCollectionTone} />
      <FeaturedServicesSection tone={featuredTone} />
      <WhyChooseUsSection tone={whyTone} />
      <TestimonialsPreviewSection tone={reviewsTone} />
      <HowToOrderSection tone={howToOrderTone} />
      <PromotionalBanner promotion={promotion} />
    </>
  );
}
