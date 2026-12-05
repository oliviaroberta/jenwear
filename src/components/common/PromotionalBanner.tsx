import type { PromotionContent } from "@/types/business";
import { PrimaryButton } from "./Buttons";
import { AccentText } from "./AccentText";

/**
 * Boxed call-to-action: heading and text on the left, black button on the right (stacks on phones).
 * Set in Sanity (Home page > Promotional banner). Hidden unless it is switched on and has a heading.
 */
export function PromotionalBanner({
  promotion,
}: {
  promotion: PromotionContent;
}) {
  if (!promotion.heading || promotion.heading.startsWith("TODO")) {
    return null;
  }

  const link = promotion.buttonLink || "/shop";
  const isOnSite = link.startsWith("/");

  return (
    <section className="container-page section-space">
      <div className="flex flex-col items-start justify-between gap-8 border border-accent bg-background p-8 sm:p-10 md:flex-row md:items-center lg:p-12">
        <div className="max-w-xl">
          <h2 className="font-heading text-[2rem] font-semibold leading-tight text-foreground sm:text-[2.25rem]">
            <AccentText text={promotion.heading} />
          </h2>
          {promotion.text ? (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {promotion.text}
            </p>
          ) : null}
        </div>
        {isOnSite ? (
          <PrimaryButton to={link} className="shrink-0">
            {promotion.buttonLabel}
          </PrimaryButton>
        ) : (
          <PrimaryButton href={link} className="shrink-0">
            {promotion.buttonLabel}
          </PrimaryButton>
        )}
      </div>
    </section>
  );
}
