import { CheckCircle2 } from "lucide-react";
import { businessContent } from "@/business";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { PageHeader } from "@/components/common/PageHeader";
import { formatGhs } from "@/lib/currency";
import { useCart } from "@/store/CartContext";

export function CheckoutSuccessPage() {
  const { lastCheckout } = useCart();

  return (
    <>
      <PageHeader
        eyebrow="Order Confirmed"
        title={businessContent.copy.checkoutSuccess.heading}
        description={businessContent.copy.checkoutSuccess.description}
      />

      <section className="container-page py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl rounded-card border border-border bg-surface p-8 shadow-card sm:p-10">
          <CheckCircle2 className="h-12 w-12 text-primary" />
          <h2 className="mt-6 text-3xl text-foreground">
            {businessContent.copy.checkoutSuccess.thankYou}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {businessContent.copy.checkoutSuccess.followUp}
          </p>

          {lastCheckout ? (
            <div className="mt-8 grid gap-6 rounded-card border border-border bg-background p-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Reference
                </p>
                <p className="mt-2 font-semibold text-foreground">
                  {lastCheckout.reference}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Order total
                </p>
                <p className="mt-2 font-semibold text-foreground">
                  {formatGhs(lastCheckout.amount)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Payment status
                </p>
                <p className="mt-2 font-semibold capitalize text-foreground">
                  {lastCheckout.status ?? "success"}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Payment channel
                </p>
                <p className="mt-2 font-semibold capitalize text-foreground">
                  {lastCheckout.payment?.channel ?? "Paystack"}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Delivery to
                </p>
                <p className="mt-2 text-foreground">
                  {lastCheckout.customer.firstName}{" "}
                  {lastCheckout.customer.lastName}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {lastCheckout.customer.address}, {lastCheckout.customer.city}
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton to="/services">Continue Shopping</PrimaryButton>
            <SecondaryButton to="/">Return Home</SecondaryButton>
          </div>
        </div>
      </section>
    </>
  );
}
