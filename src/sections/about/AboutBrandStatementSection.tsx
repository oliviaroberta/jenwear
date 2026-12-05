import { useSiteContent } from "@/store/SiteContentContext";
import { FadeIn } from "@/components/common/FadeIn";

/** Full-width centred brand statement. No box, no background colour. */
export function AboutBrandStatementSection() {
  const { content } = useSiteContent();
  const copy = content.copy.about;

  return (
    <section className="bg-background section-space-compact">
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
