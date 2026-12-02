import { CheckCircle2 } from "lucide-react";
import { businessContent } from "@/business";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useSiteContent } from "@/store/SiteContentContext";

type SectionTone = "light" | "dark";

export function HowToOrderSection({ tone = "dark" }: { tone?: SectionTone }) {
  const { content } = useSiteContent();

  return (
    <section
      className={`border-t border-border ${tone === "light" ? "bg-surface/60" : "bg-background"}`}
    >
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow={businessContent.copy.home.howToOrderEyebrow}
          title={businessContent.copy.home.howToOrderHeading}
          description={businessContent.copy.home.howToOrderDescription}
          align="center"
        />

        <ul className="mx-auto mt-10 max-w-2xl space-y-4">
          {content.howToOrderSteps.map((step) => (
            <li
              key={step.title}
              className="flex items-start gap-3 text-base leading-relaxed text-foreground transition-transform duration-200 hover:translate-x-1"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p>{step.title}</p>
                {step.description ? (
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
