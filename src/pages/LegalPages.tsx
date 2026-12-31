import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useSiteContent } from "@/store/SiteContentContext";

/**
 * Privacy policy and Terms of sale. Plain, general wording for a small online shop in Ghana.
 * DRAFT: have the business owner (and ideally a lawyer) read and approve it before launch.
 * Contact details come from Sanity (Site settings), so they stay up to date.
 */

const LAST_UPDATED = "31 December 2026";

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className="bg-background pt-12 sm:pt-14">
        <div className="container-page text-center">
          <div className="flex items-center gap-6 sm:gap-8">
            <span className="h-px flex-1 bg-accent" aria-hidden="true" />
            <h1 className="font-heading text-[2.5rem] font-semibold leading-none text-foreground sm:text-[3rem]">
              {title}
            </h1>
            <span className="h-px flex-1 bg-accent" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Last updated {LAST_UPDATED}</p>
        </div>
      </header>
      <section className="container-page pt-6 sm:pt-8">
        <div className="mx-auto max-w-2xl space-y-6 text-base leading-relaxed text-foreground [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-[1.5rem] [&_h2]:font-semibold [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:underline">
          {children}
        </div>
      </section>
    </>
  );
}

/** How to reach the business, from Site settings; falls back to the Contact page. */
function ContactLine() {
  const { config } = useSiteContent();
  const email = config.email && !config.email.includes("TODO") ? config.email : "";
  const phone = config.phone && !config.phone.includes("TODO") ? config.phone : "";
  return (
    <p>
      {email ? (
        <>
          Email <a href={`mailto:${email}`}>{email}</a>
          {phone ? `, call or WhatsApp ${phone}` : ""}, or use our <Link to="/contact">Contact page</Link>.
        </>
      ) : (
        <>
          Use our <Link to="/contact">Contact page</Link>
          {phone ? ` or call or WhatsApp ${phone}` : ""}.
        </>
      )}
    </p>
  );
}

export function PrivacyPage() {
  const { config } = useSiteContent();
  const name = config.businessName;

  return (
    <LegalLayout title="Privacy policy">
      <p>
        This policy explains what personal information {name} collects when you use this website, why, and how it is
        protected. {name} is based in Ghana and handles personal information in line with the Data Protection Act,
        2012 (Act 843).
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>When you order:</strong> your name, email address, phone number, delivery address and any notes you
          add, plus the products you bought.
        </li>
        <li>
          <strong>When you contact us:</strong> your name, phone number, email address and your message.
        </li>
        <li>
          <strong>Payments:</strong> card and mobile money payments are handled by Paystack. We never see or store your
          card or mobile money PIN; we only receive confirmation that the payment went through.
        </li>
        <li>
          <strong>On your device:</strong> your cart and wishlist are saved in your own browser so they are still there
          when you come back. They are not sent to us.
        </li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To process, deliver and follow up on your orders.</li>
        <li>To reply to your messages and questions.</li>
        <li>To keep records needed for accounting and the law.</li>
      </ul>
      <p>We do not sell your information, and we do not send you marketing messages unless you ask us to.</p>

      <h2>Who we share it with</h2>
      <p>Only the services needed to run the shop, and only what they need:</p>
      <ul>
        <li>Paystack, to take payments.</li>
        <li>Our order records system (Airtable), where orders and messages are stored.</li>
        <li>Our website hosting (Cloudflare) and product content service (Sanity).</li>
        <li>Delivery riders or couriers, who receive your name, phone number and address to deliver your order.</li>
      </ul>
      <p>Some of these services store information outside Ghana. They are required to keep it secure.</p>

      <h2>How long we keep it</h2>
      <p>
        We keep order records for as long as we need them for the business and the law (usually up to six years), and
        messages for as long as needed to help you. You can ask us to delete your information sooner where the law
        allows.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it.
        You can also complain to the Data Protection Commission of Ghana.
      </p>

      <h2>Contact</h2>
      <ContactLine />
    </LegalLayout>
  );
}

export function TermsPage() {
  const { config } = useSiteContent();
  const name = config.businessName;

  return (
    <LegalLayout title="Terms of sale">
      <p>
        These terms apply when you buy from {name} through this website. By placing an order you agree to them.
      </p>

      <h2>Products and prices</h2>
      <ul>
        <li>Prices are in Ghana cedis (GH₵) and are confirmed at checkout.</li>
        <li>
          We try to show colours and details as accurately as possible, but they can look slightly different on
          different screens.
        </li>
        <li>Products are subject to availability. If an item is no longer available after you pay, we will contact you and refund you.</li>
      </ul>

      <h2>Orders and payment</h2>
      <ul>
        <li>Your order is confirmed once Paystack confirms your payment.</li>
        <li>Payments are processed securely by Paystack by card or mobile money.</li>
        <li>
          If a payment goes through but something looks wrong with your order, we will contact you before sending it.
        </li>
      </ul>

      <h2>Delivery</h2>
      <p>
        Delivery areas, costs and times are explained on our <Link to="/delivery-returns">Delivery &amp; returns</Link>{" "}
        page. Any delivery fee is shown in your cart before you pay. Please make sure your phone number and address are
        correct so we can reach you.
      </p>

      <h2>Returns and refunds</h2>
      <p>
        Our return rules are on the <Link to="/delivery-returns">Delivery &amp; returns</Link> page. Where a refund is
        agreed, it is paid back to the original payment method.
      </p>

      <h2>Contact</h2>
      <ContactLine />
    </LegalLayout>
  );
}
