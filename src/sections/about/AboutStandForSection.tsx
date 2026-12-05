import { useSiteContent } from "@/store/SiteContentContext";
import { FadeIn } from "@/components/common/FadeIn";
import { SectionHeading } from "@/components/common/SectionHeading";

/** Three values in one full-width row, separated by nude lines. Stacked with horizontal lines on phones. */
export function AboutStandForSection() {
  const { content } = useSiteContent();
  const copy = content.copy.about;

  return (
    <section className="bg-background section-space">
      <div className="container-page">
        <FadeIn>
          <SectionHeading eyebrow={copy.valuesEyebrow} title={copy.valuesHeading} />
        </FadeIn>
        <ul className="mt-6 sm:mt-8 grid grid-cols-1 max-sm:grid-cols-2 md:grid-cols-3">
          {copy.values.map((value, index) => (
            <li
              key={value.title}
              className={[
                "flex flex-col items-center px-6 py-10 text-center md:py-6 max-sm:px-3 max-sm:py-6",
                index === 1 ? "border-accent md:border-l max-sm:border-l" : "",
                index === 2 ? "border-t border-accent md:border-l md:border-t-0 max-sm:col-span-2" : "",
              ].join(" ")}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center border border-accent font-heading text-base font-semibold text-accent-text">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-heading text-[24px] font-semibold leading-tight text-foreground">
                {value.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
