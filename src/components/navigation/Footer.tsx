import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { SocialLinks } from "@/components/common/SocialLinks";
import { Wordmark } from "@/components/common/Wordmark";
import { buildMailtoUrl, buildTelUrl } from "@/lib/site-settings";
import { whatsappLink } from "@/lib/whatsapp";
import { useSiteContent } from "@/store/SiteContentContext";
import { useOptionalSections } from "@/hooks/use-optional-sections";

/** True only for real values. Empty values and TODO placeholders never reach the live site. */
function hasValue(value?: string | null): value is string {
  return Boolean(value && value.trim() && !value.includes("TODO"));
}

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
      {children}
    </h2>
  );
}

const linkClass =
  "text-sm text-footer-text transition-colors duration-200 hover:text-accent max-sm:inline-block max-sm:py-3 max-sm:-my-3";

export function Footer() {
  const year = new Date().getFullYear();
  const { config, content } = useSiteContent();
  // Sale and Client Cam only show once they have content in Sanity.
  const { showSale, showClientCam } = useOptionalSections();
  const phoneNumbers = config.phoneNumbers.filter(hasValue);
  const hasContact =
    phoneNumbers.length > 0 ||
    hasValue(config.whatsapp) ||
    hasValue(config.email) ||
    hasValue(config.address) ||
    hasValue(config.openingHours);
  const hasSocial =
    hasValue(config.socialLinks.instagram) || hasValue(config.socialLinks.tiktok);

  return (
    <footer className="bg-footer text-footer-text">
      <div className="container-page grid grid-cols-1 max-sm:grid-cols-2 gap-10 gap-x-10 max-sm:gap-x-6 max-sm:gap-y-8 pb-10 max-sm:pb-8 pt-12 max-sm:pt-10 sm:grid-cols-2 sm:pt-14 lg:grid-cols-4 lg:pb-12 lg:pt-16">
        {/* Brand */}
        <div className="max-sm:col-span-2">
          <Wordmark variant="light" size="sm" />
          <p className="mt-5 max-w-[260px] text-[14px] leading-[1.7] text-footer-subtle">
            {content.copy.footer.tagline}
          </p>
        </div>

        {/* Shop */}
        <nav aria-label="Shop">
          <FooterHeading>Shop</FooterHeading>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <Link to="/shop" className={linkClass}>
                All products
              </Link>
            </li>
            {showSale ? (
              <li>
                <Link to="/sale" className={linkClass}>
                  Sale
                </Link>
              </li>
            ) : null}
            {showClientCam ? (
              <li>
                <Link to="/client-cam" className={linkClass}>
                  Client Cam
                </Link>
              </li>
            ) : null}
          </ul>
        </nav>

        {/* Help */}
        <nav aria-label="Help">
          <FooterHeading>Help</FooterHeading>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <Link to="/about" className={linkClass}>
                About us
              </Link>
            </li>
            <li>
              <Link to="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
            <li>
              <Link to="/delivery-returns" className={linkClass}>
                Delivery &amp; returns
              </Link>
            </li>
            <li>
              <Link to="/contact#faq" className={linkClass}>
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/privacy" className={linkClass}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className={linkClass}>
                Terms of sale
              </Link>
            </li>
          </ul>
        </nav>

        {/* Get in touch: each line hidden when its value is empty or TODO. Social logos sit below. */}
        {hasContact || hasSocial ? (
          <div className="max-sm:col-span-2">
            <FooterHeading>Get in touch</FooterHeading>
            {hasContact ? (
              <ul className="mt-5 flex flex-col gap-3 text-[14px] leading-[1.7] text-footer-text">
                {phoneNumbers.map((phone) => (
                  <li key={phone}>
                    <a href={buildTelUrl(phone)} className={linkClass}>
                      {phone}
                    </a>
                  </li>
                ))}
                {hasValue(config.whatsapp) ? (
                  <li>
                    <a
                      href={whatsappLink(config.whatsappMessage, config.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Chat on WhatsApp
                    </a>
                  </li>
                ) : null}
                {hasValue(config.email) ? (
                  <li>
                    <a href={buildMailtoUrl(config.email)} className={linkClass}>
                      {config.email}
                    </a>
                  </li>
                ) : null}
                {hasValue(config.address) ? (
                  <li className="text-footer-subtle">{config.address}</li>
                ) : null}
                {hasValue(config.openingHours) ? (
                  <li className="text-footer-subtle">{config.openingHours}</li>
                ) : null}
              </ul>
            ) : null}
            {hasSocial ? (
              <SocialLinks
                tone="light"
                iconSize="h-[26px] w-[26px]"
                className="mt-6"
              />
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="border-t border-footer-divider">
        <div className="container-page flex flex-col items-center justify-between gap-3 pb-24 pt-[22px] sm:pb-7 text-center text-xs text-footer-muted sm:flex-row sm:text-left">
          <p>
            © {year} {config.businessName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
