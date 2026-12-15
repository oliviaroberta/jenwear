import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { whatsappLink } from "@/lib/whatsapp";
import { useSiteContent } from "@/store/SiteContentContext";

function isReal(value?: string | null): value is string {
  return Boolean(value && value.trim() && !value.includes("TODO"));
}

/**
 * Desktop homepage: a boxed call to contact us on WhatsApp or follow on Instagram.
 * Each button appears only when its link is set in Sanity. Hidden when neither is set.
 */
export function StayInTouchSection() {
  const { config } = useSiteContent();
  const hasWhatsApp = isReal(config.whatsapp);
  const instagram = isReal(config.socialLinks.instagram) ? config.socialLinks.instagram : "";

  if (!hasWhatsApp && !instagram) {
    return null;
  }

  return (
    <section className="container-page section-space">
      <div className="flex items-center justify-between gap-10 border border-accent bg-background p-12">
        <div className="max-w-xl">
          <p className="eyebrow">Stay in touch</p>
          <h2 className="mt-4 font-heading text-[2.25rem] font-semibold leading-tight text-foreground">
            Questions about a product, delivery or your order?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Message us on WhatsApp, or follow us on Instagram for new arrivals and styling ideas.
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          {hasWhatsApp ? (
            <PrimaryButton href={whatsappLink(config.whatsappMessage, config.whatsapp)}>
              Chat on WhatsApp
            </PrimaryButton>
          ) : null}
          {instagram ? <SecondaryButton href={instagram}>Instagram</SecondaryButton> : null}
        </div>
      </div>
    </section>
  );
}
