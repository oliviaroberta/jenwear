import { InstagramIcon, TikTokIcon } from "@/components/common/SocialIcons";
import { PromotionalBanner } from "@/components/common/PromotionalBanner";
import { FeaturedServicesSection } from "@/sections/home/FeaturedServicesSection";
import { HeroCarousel } from "@/sections/home/HeroCarousel";
import { HowToOrderSection } from "@/sections/home/HowToOrderSection";
import { NewCollectionSection } from "@/sections/home/NewCollectionSection";
import { ShopCategoriesSection } from "@/sections/home/ShopCategoriesSection";
import { CategoryIconsSection } from "@/sections/home/CategoryIconsSection";
import { StayInTouchSection } from "@/sections/home/StayInTouchSection";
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
  const { promotion } = content;
  const socialItems = [
    { label: "Instagram", href: config.socialLinks.instagram, Icon: InstagramIcon },
    { label: "TikTok", href: config.socialLinks.tiktok, Icon: HeroTikTokIcon },
  ].filter((item) => Boolean(item.href));

  return (
    <div className="flex flex-col">
      <div className="relative order-1">
        <HeroCarousel slides={content.heroSlides} />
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
                  className="inline-flex h-12 w-12 items-center justify-center border border-white/60 bg-black/40 text-white transition-colors duration-200 hover:bg-black/70"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Phones and tablets: shop by category tiles. */}
      <div className="order-2 lg:hidden">
        <ShopCategoriesSection />
      </div>
      {/* Desktop: round category icons. */}
      <div className="order-2 hidden lg:order-2 lg:block">
        <CategoryIconsSection />
      </div>
      <div className="order-3 lg:order-4">
        <FeaturedServicesSection />
      </div>
      <div className="order-4 lg:order-3">
        <NewCollectionSection />
      </div>
      <div className="order-5 lg:order-9">
        <PromotionalBanner promotion={promotion} />
      </div>
      <div className="order-6 lg:order-5">
        <WhyChooseUsSection />
      </div>
      <div className="order-7 lg:order-6">
        <HowToOrderSection />
      </div>
      <div className="order-8 lg:order-8">
        <ClientCamStripSection />
      </div>
      <div className="order-9 lg:order-7">
        <TestimonialsPreviewSection />
      </div>
      {/* Desktop only. */}
      <div className="order-10 hidden lg:order-10 lg:block">
        <StayInTouchSection />
      </div>
    </div>
  );
}
