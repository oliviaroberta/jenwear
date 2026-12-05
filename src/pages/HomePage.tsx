import { InstagramIcon, TikTokIcon } from "@/components/common/SocialIcons";
import { businessConfig } from "@/business";
import { PrimaryButton } from "@/components/common/Buttons";
import { AccentText } from "@/components/common/AccentText";
import { FadeIn } from "@/components/common/FadeIn";
import { PromotionalBanner } from "@/components/common/PromotionalBanner";
import { FeaturedServicesSection } from "@/sections/home/FeaturedServicesSection";
import { HowToOrderSection } from "@/sections/home/HowToOrderSection";
import { NewCollectionSection } from "@/sections/home/NewCollectionSection";
import { ShopCategoriesSection } from "@/sections/home/ShopCategoriesSection";
import { ClientCamStripSection } from "@/sections/home/ClientCamStripSection";
import { TestimonialsPreviewSection } from "@/sections/home/TestimonialsPreviewSection";
import { WhyChooseUsSection } from "@/sections/home/WhyChooseUsSection";
import { useReviewData } from "@/store/ReviewDataContext";
import { useSiteContent } from "@/store/SiteContentContext";
import { useStorefrontData } from "@/store/StorefrontDataContext";

/** The hero sits on black, so the TikTok note is white. */
function HeroTikTokIcon({ className }: { className: string }) {
  return <TikTokIcon className={className} tone="light" />;
}

export function HomePage() {
  const { content, config } = useSiteContent();
  const { categoryCards, products } = useStorefrontData();
  const { reviews } = useReviewData();
  const { hero, promotion } = content;
  const socialItems = [
    { label: "Instagram", href: config.socialLinks.instagram, Icon: InstagramIcon },
    { label: "TikTok", href: config.socialLinks.tiktok, Icon: HeroTikTokIcon },
  ].filter((item) => Boolean(item.href));

  return (
    <>
      <section className="relative bg-background">
        {socialItems.length > 0 ? (
          <div className="pointer-events-none absolute inset-y-0 right-5 z-10 hidden items-center xl:flex">
            <div className="pointer-events-auto flex flex-col items-center gap-3">
              {socialItems.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${config.businessName} on ${label}`}
                  className="inline-flex h-12 w-12 items-center justify-center border border-primary bg-primary text-primary-foreground transition-colors duration-200 hover:bg-primary-hover"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        ) : null}
        <div className="container-page pt-6 sm:pt-10">
          <div className="relative h-[400px] overflow-hidden bg-placeholder sm:h-[480px] lg:h-[560px]">
            <img
              src={hero.image}
              alt={hero.imageAlt}
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-5 border border-background"
              aria-hidden="true"
            />
          </div>

          <FadeIn>
            <div className="relative mx-auto -mt-14 max-w-[720px] border border-accent bg-background px-6 py-10 text-center shadow-card sm:-mt-[90px] sm:px-12 sm:py-12">
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1 className="mt-4 font-heading text-[2.5rem] font-semibold leading-[1.05] text-foreground sm:text-[3.75rem]">
                <AccentText text={hero.heading} />
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                {hero.text}
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 max-sm:items-center sm:flex-row">
                <PrimaryButton
                  to="/shop"
                  className="max-sm:min-h-11 max-sm:px-6 max-sm:py-3 max-sm:text-[12px]"
                >
                  {config.primaryCta.label || businessConfig.primaryCta.label}
                </PrimaryButton>
              </div>

              {hero.trustIndicators.length > 0 ? (
                <ul className="mt-8 flex flex-wrap justify-center gap-3 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {hero.trustIndicators.map((indicator) => (
                    <li key={indicator} className="border border-accent px-3 py-2">
                      {indicator}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </FadeIn>
        </div>
      </section>

      <ShopCategoriesSection />
      <FeaturedServicesSection />
      <NewCollectionSection />
      <PromotionalBanner promotion={promotion} />
      <WhyChooseUsSection />
      <HowToOrderSection />
      <ClientCamStripSection />
      <TestimonialsPreviewSection />
    </>
  );
}
