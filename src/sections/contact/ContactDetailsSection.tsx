import { businessContent } from "@/business";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { ContactForm } from "@/components/common/ContactForm";
import { SocialLinks } from "@/components/common/SocialLinks";
import { buildMailtoUrl, buildTelUrl } from "@/lib/site-settings";
import { whatsappLink } from "@/lib/whatsapp";
import { useSiteContent } from "@/store/SiteContentContext";

export function ContactDetailsSection() {
  const { config } = useSiteContent();
  const phoneNumbers = config.phoneNumbers;
  const hasWhatsApp = Boolean(config.whatsapp) && !config.whatsapp.includes("TODO");
  // Phone, WhatsApp, email, location, hours. Any item with an empty or TODO value is hidden.
  const detailItems = [
    { label: "Phone", value: config.phone, href: undefined },
    {
      label: "WhatsApp",
      value: hasWhatsApp ? "Chat on WhatsApp" : "",
      href: hasWhatsApp ? whatsappLink(config.whatsappMessage, config.whatsapp) : undefined,
    },
    { label: "Email", value: config.email, href: buildMailtoUrl(config.email) },
    { label: "Location", value: config.address, href: config.mapUrl },
    { label: "Opening hours", value: config.openingHours, href: undefined },
  ].filter((item) => Boolean(item.value) && !(item.value ?? "").includes("TODO"));

  return (
    <section>
      <div className="container-page section-space">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow">
              {businessContent.copy.contact.detailsEyebrow}
            </p>
            <h2 className="mt-4 text-3xl leading-tight text-foreground sm:text-4xl">
              {businessContent.copy.contact.detailsHeading}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {businessContent.copy.contact.detailsText}
            </p>

            <dl className="mt-6 sm:mt-8 space-y-6 border-t border-border pt-8">
              {detailItems.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-base leading-relaxed text-foreground">
                    {item.label === "Phone" ? (
                      <div className="flex flex-col gap-1">
                        {phoneNumbers.map((phone) => (
                          <a
                            key={phone}
                            href={buildTelUrl(phone)}
                            className="transition-colors hover:text-primary"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    ) : item.href ? (
                      <a
                        href={item.href}
                        className="transition-colors hover:text-primary"
                        {...(item.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton to="/shop">
                {businessContent.copy.contact.shopCta}
              </PrimaryButton>
              {config.mapUrl ? (
                <SecondaryButton href={config.mapUrl}>Open map</SecondaryButton>
              ) : null}
            </div>

            <SocialLinks className="mt-8" iconSize="h-[26px] w-[26px]" />
          </div>

          <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
