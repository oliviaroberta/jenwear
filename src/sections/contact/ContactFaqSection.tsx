import { FAQAccordion } from "@/components/common/FAQAccordion";
import { PromotionalBanner } from "@/components/common/PromotionalBanner";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useSiteContent } from "@/store/SiteContentContext";

/** FAQs from Sanity (FAQs), then the promotional banner. The FAQ block is hidden when there are none. */
export function ContactFaqSection() {
  const { content } = useSiteContent();

  return (
    <>
      {content.faqs.length > 0 ? (
        <section id="faq" className="border-t border-border">
          <div className="container-page section-space">
            <SectionHeading
              eyebrow={content.copy.contact.faqEyebrow}
              title={content.copy.contact.faqHeading}
              description={content.copy.contact.faqDescription}
            />
            <div className="mt-6 sm:mt-8">
              <FAQAccordion items={content.faqs} />
            </div>
          </div>
        </section>
      ) : null}
      <PromotionalBanner promotion={content.promotion} />
    </>
  );
}
