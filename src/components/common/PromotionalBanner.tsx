import type { PromotionContent } from "@/types/business";
import { PrimaryButton } from "./Buttons";

export function PromotionalBanner({
  promotion,
}: {
  promotion: PromotionContent;
}) {
  return (
    <section className="container-page py-12 sm:py-16">
      <div className="relative overflow-hidden rounded-card border border-border bg-secondary/20">
        {promotion.backgroundImage ? (
          <img
            src={promotion.backgroundImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-contain"
          />
        ) : null}
        <div className="absolute inset-0 bg-foreground/68" aria-hidden="true" />
        <div className="relative px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl leading-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              {promotion.heading}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
              {promotion.text}
            </p>
            <PrimaryButton
              to="/services"
              className="mt-8 bg-surface text-foreground hover:bg-secondary"
            >
              {promotion.buttonLabel}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
