import { businessContent } from "@/business";
import { FadeIn } from "@/components/common/FadeIn";

/** Full-width centred brand statement. No box, no background colour. */
export function AboutBrandStatementSection() {
  const copy = businessContent.copy.about;

  return (
    <section className="bg-background py-14 sm:py-20 lg:py-24">
      <div className="container-page">
        <FadeIn>
          <div className="mx-auto max-w-[820px] text-center">
            <span
              aria-hidden="true"
              className="block font-heading text-[96px] leading-none text-accent"
            >
              “
            </span>
            <blockquote className="-mt-6 font-heading text-[1.75rem] italic leading-snug text-foreground sm:text-[2.125rem]">
              {copy.brandStatement}
            </blockquote>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
