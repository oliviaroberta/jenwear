import { businessContent } from "@/business";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { PromotionalBanner } from "@/components/common/PromotionalBanner";
import { SectionHeading } from "@/components/common/SectionHeading";

export function ContactFaqSection() {
  return (
    <>
      <section className="border-t border-border bg-secondary/20">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <SectionHeading
            eyebrow={businessContent.copy.contact.faqEyebrow}
            title={businessContent.copy.contact.faqHeading}
            description={businessContent.copy.contact.faqDescription}
          />
          <div className="mt-10">
            <FAQAccordion items={businessContent.faqs} />
          </div>
        </div>
      </section>
      <PromotionalBanner promotion={businessContent.promotion} />
    </>
  );
}
