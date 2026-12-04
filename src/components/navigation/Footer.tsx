import { NavLink } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/common/SocialLinks";
import { buildMailtoUrl, buildTelUrl } from "@/lib/site-settings";
import { useSiteContent } from "@/store/SiteContentContext";

export function Footer() {
  const year = new Date().getFullYear();
  const { config } = useSiteContent();
  const phoneNumbers = config.phoneNumbers;

  return (
    <footer className="footer-blend border-t border-footer-muted/25 text-footer-foreground">
      <div className="container-page grid gap-8 py-10 sm:py-12 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <img
            src={config.logoOnDark}
            alt={config.businessName}
            width={64}
            height={64}
            className="mb-4 h-16 w-auto object-contain"
          />
          <p className="font-heading text-2xl font-semibold text-footer-foreground">
            {config.businessName}
          </p>
          <p className="mt-2 text-sm font-medium leading-relaxed text-footer-foreground/85">
            {config.tagline}.
          </p>
          <SocialLinks className="mt-5" />
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-footer-foreground">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {config.navigation.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `inline-flex items-center border-b border-transparent pb-0.5 text-sm font-semibold transition-all duration-200 hover:translate-x-0.5 hover:border-footer-foreground hover:text-footer-foreground ${isActive ? "text-footer-foreground" : "text-footer-foreground/85"}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-footer-foreground">
            Visit &amp; Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-footer-foreground">
            <li className="flex gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span className="font-medium text-footer-foreground/85">
                {config.address}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                {phoneNumbers.map((phone) => (
                  <a
                    key={phone}
                    className="inline-flex w-fit items-center border-b border-transparent pb-0.5 font-semibold transition-all duration-200 hover:translate-x-0.5 hover:border-footer-foreground hover:text-footer-foreground"
                    href={buildTelUrl(phone)}
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <a
                className="inline-flex w-fit items-center border-b border-transparent pb-0.5 font-semibold transition-all duration-200 hover:translate-x-0.5 hover:border-footer-foreground hover:text-footer-foreground"
                href={buildMailtoUrl(config.email)}
              >
                {config.email}
              </a>
            </li>
          </ul>
          {config.openingHours ? (
            <p className="mt-4 text-sm font-medium leading-relaxed text-footer-foreground/85">
              {config.openingHours}
            </p>
          ) : null}
        </div>
      </div>

      <div className="border-t border-footer-muted/25">
        <div className="container-page py-3 text-center">
          <p className="text-xs font-medium text-footer-foreground/85">
            Copyright {year} {config.copyright}
          </p>
          <p className="mt-2 text-[0.7rem] font-medium tracking-[0.08em] text-footer-muted">
            Created by Olivia-Roberta
          </p>
        </div>
      </div>
    </footer>
  );
}
