import { useSiteContent } from "@/store/SiteContentContext";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { FadeIn } from "@/components/common/FadeIn";
import { useOptionalSections } from "@/hooks/use-optional-sections";

/** Closing call to action in a nude-bordered white box. */
export function AboutCtaSection() {
  const { content } = useSiteContent();
  const copy = content.copy.about;
  const { showClientCam } = useOptionalSections();

  return (
    <section className="bg-background section-space">
      <div className="container-page">
        <FadeIn>
          <div className="border border-accent bg-background px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 className="font-heading text-[2.25rem] font-semibold leading-tight text-foreground sm:text-[2.25rem] lg:text-[2.25rem]">
              {copy.ctaHeading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {copy.ctaText}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PrimaryButton to="/shop">{copy.ctaShop}</PrimaryButton>
              {showClientCam ? (
                <SecondaryButton to="/client-cam">{copy.ctaClientCam}</SecondaryButton>
              ) : null}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
