import { PortableText } from "@/components/common/PortableText";
import { useSiteContent } from "@/store/SiteContentContext";

/** Delivery & returns, written in Sanity (Delivery & returns). Linked from the footer. */
export function DeliveryReturnsPage() {
  const { deliveryReturns } = useSiteContent();
  const hasBody = deliveryReturns.body.length > 0;

  return (
    <>
      <header className="bg-background pt-12 sm:pt-14">
        <div className="container-page text-center">
          <div className="flex items-center gap-6 sm:gap-8">
            <span className="h-px flex-1 bg-accent" aria-hidden="true" />
            <h1 className="font-heading text-[2.5rem] font-semibold leading-none text-foreground sm:text-[3rem]">
              {deliveryReturns.heading}
            </h1>
            <span className="h-px flex-1 bg-accent" aria-hidden="true" />
          </div>
        </div>
      </header>

      <section className="container-page pt-6 sm:pt-8">
        <div className="mx-auto max-w-2xl">
          {hasBody ? (
            <PortableText blocks={deliveryReturns.body} />
          ) : (
            <p className="text-center text-base leading-relaxed text-muted-foreground">
              Delivery and return details are coming soon. Please contact us if you have a question about your order.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
