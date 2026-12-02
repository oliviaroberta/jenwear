import { businessContent } from "@/business";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { ContactForm } from "@/components/common/ContactForm";
import { SocialLinks } from "@/components/common/SocialLinks";
import { buildMailtoUrl, buildTelUrl } from "@/lib/site-settings";
import { useSiteContent } from "@/store/SiteContentContext";

export function ContactDetailsSection() {
  const { config } = useSiteContent();
  const phoneNumbers = config.phoneNumbers;
  const detailItems = [
    { label: "Phone", value: config.phone },
    { label: "Email", value: config.email, href: buildMailtoUrl(config.email) },
    { label: "Address", value: config.address, href: config.mapUrl },
    { label: "Opening hours", value: config.openingHours },
  ].filter((item) => Boolean(item.value));

  return (
    <section className="bg-surface/60">
      <div className="container-page py-16 sm:py-20 lg:py-24">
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

            <dl className="mt-10 space-y-6 border-t border-border pt-8">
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
              <PrimaryButton to="/services">
                {businessContent.copy.contact.shopCta}
              </PrimaryButton>
              {config.mapUrl ? (
                <SecondaryButton href={config.mapUrl}>Open map</SecondaryButton>
              ) : null}
            </div>

            <SocialLinks className="mt-8" />
          </div>

          <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
