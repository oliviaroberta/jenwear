import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { CartSummary } from "@/components/common/CartSummary";
import { useSiteContent } from "@/store/SiteContentContext";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import {
  initializePaystackTransaction,
  openPaystackCheckout,
  verifyPaystackTransaction,
} from "@/lib/paystack";
import { useCart, type CheckoutFormValues } from "@/store/CartContext";

const initialForm: CheckoutFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  notes: "",
};

export function CheckoutPage() {
  const navigate = useNavigate();
  // Shown on the success page as the amount paid: items plus the delivery fee the server charged.
  const { config: siteConfig } = useSiteContent();
  const {
    items,
    subtotal,
    clearCart,
    removeItem,
    setLastCheckout,
    updateQuantity,
  } = useCart();
  const [values, setValues] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const onChange = (key: keyof CheckoutFormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const validate = () => {
    if (!values.firstName.trim() || !values.lastName.trim())
      return "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      return "Please enter a valid email address.";
    if (values.phone.trim().length < 8)
      return "Please enter a valid phone number.";
    if (!values.address.trim()) return "Please enter your delivery address.";
    if (!values.city.trim()) return "Please enter your city or area.";
    return "";
  };

  const handleCheckout = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setError("");
      setIsSubmitting(true);

      const customer = {
        ...values,
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        address: values.address.trim(),
        city: values.city.trim(),
        notes: values.notes.trim(),
      };

      const checkoutRequestItems = items.map((item) => ({
        id: item.product.id,
        ...(item.size ? { size: item.size } : {}),
        ...(item.shade ? { shade: item.shade } : {}),
        quantity: item.quantity,
      }));

      const checkoutSummaryItems = items.map((item) => ({
        id: item.product.id,
        ...(item.size ? { size: item.size } : {}),
        ...(item.shade ? { shade: item.shade } : {}),
        name: item.product.name,
        quantity: item.quantity,
        amount: item.product.amount,
      }));

      const initialized = await initializePaystackTransaction({
        customer,
        items: checkoutRequestItems,
      });

      openPaystackCheckout(initialized.accessCode, {
        onSuccess: async (transaction) => {
          try {
            const verification = await verifyPaystackTransaction(
              transaction.reference,
            );
            if (!verification.paid) {
              throw new Error(
                verification.message ||
                  "Payment was not confirmed. Please contact us with your reference.",
              );
            }

            setLastCheckout({
              reference: verification.reference,
              amount: subtotal + siteConfig.deliveryFee,
              createdAt: new Date().toISOString(),
              status: "success",
              customer,
              items: checkoutSummaryItems,
              payment: {
                verifiedAt: new Date().toISOString(),
                ...(verification.transaction?.id
                  ? { transactionId: verification.transaction.id }
                  : {}),
                ...(verification.transaction?.channel
                  ? { channel: verification.transaction.channel }
                  : {}),
              },
            });

            clearCart();
            setIsSubmitting(false);
            navigate(
              `/checkout/success?reference=${encodeURIComponent(verification.reference)}`,
            );
          } catch (verificationError) {
            setIsSubmitting(false);
            setError(
              verificationError instanceof Error
                ? verificationError.message
                : "Payment verification failed. Please contact us with your reference.",
            );
          }
        },
        onCancel: () => {
          setIsSubmitting(false);
        },
        onError: (paystackError) => {
          setIsSubmitting(false);
          setError(paystackError.message || "Checkout could not start.");
        },
      });
    } catch (checkoutError) {
      setIsSubmitting(false);
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Checkout could not start.",
      );
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Checkout"
        title="Complete your order"
        description="Enter your delivery details and pay securely with Paystack."
      />

      <section className="container-page section-space">
        {items.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            description="Add products before you continue to checkout."
          />
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-xs font-medium uppercase tracking-[0.12em] text-foreground">
                  <span>First name</span>
                  <input
                    value={values.firstName}
                    onChange={(event) =>
                      onChange("firstName", event.target.value)
                    }
                    className="w-full rounded-button border border-input bg-background px-4 py-3 text-base text-foreground focus:border-ring focus:outline-none md:text-sm"
                  />
                </label>
                <label className="space-y-2 text-xs font-medium uppercase tracking-[0.12em] text-foreground">
                  <span>Last name</span>
                  <input
                    value={values.lastName}
                    onChange={(event) =>
                      onChange("lastName", event.target.value)
                    }
                    className="w-full rounded-button border border-input bg-background px-4 py-3 text-base text-foreground focus:border-ring focus:outline-none md:text-sm"
                  />
                </label>
                <label className="space-y-2 text-xs font-medium uppercase tracking-[0.12em] text-foreground">
                  <span>Email</span>
                  <input
                    type="email"
                    value={values.email}
                    onChange={(event) => onChange("email", event.target.value)}
                    className="w-full rounded-button border border-input bg-background px-4 py-3 text-base text-foreground focus:border-ring focus:outline-none md:text-sm"
                  />
                </label>
                <label className="space-y-2 text-xs font-medium uppercase tracking-[0.12em] text-foreground">
                  <span>Phone</span>
                  <input
                    value={values.phone}
                    onChange={(event) => onChange("phone", event.target.value)}
                    className="w-full rounded-button border border-input bg-background px-4 py-3 text-base text-foreground focus:border-ring focus:outline-none md:text-sm"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-foreground sm:col-span-2">
                  <span>Delivery address</span>
                  <input
                    value={values.address}
                    onChange={(event) =>
                      onChange("address", event.target.value)
                    }
                    className="w-full rounded-button border border-input bg-background px-4 py-3 text-base text-foreground focus:border-ring focus:outline-none md:text-sm"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-foreground sm:col-span-2">
                  <span>City / area</span>
                  <input
                    value={values.city}
                    onChange={(event) => onChange("city", event.target.value)}
                    className="w-full rounded-button border border-input bg-background px-4 py-3 text-base text-foreground focus:border-ring focus:outline-none md:text-sm"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-foreground sm:col-span-2">
                  <span>Order notes</span>
                  <textarea
                    value={values.notes}
                    onChange={(event) => onChange("notes", event.target.value)}
                    rows={4}
                    className="w-full rounded-card border border-input bg-background px-4 py-3 text-base text-foreground focus:border-ring focus:outline-none md:text-sm"
                  />
                </label>
              </div>

              {error ? (
                <p className="mt-5 text-sm font-medium text-destructive">
                  {error}
                </p>
              ) : null}
              <p className="mt-5 text-sm text-muted-foreground">
                Payments are processed securely with Paystack. Live checkout
                requires the Paystack server keys to be configured on the Worker
                (see README).
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryButton
                  onClick={handleCheckout}
                  className="px-6 py-3"
                  disabled={isSubmitting || items.length === 0}
                >
                  {isSubmitting ? "Starting payment..." : "Pay with Paystack"}
                </PrimaryButton>
                <SecondaryButton to="/cart">Back to Cart</SecondaryButton>
              </div>
            </div>

            <CartSummary
              items={items}
              subtotal={subtotal}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeItem}
            />
          </div>
        )}

        {items.length === 0 ? (
          <div className="mt-8 text-center">
            <PrimaryButton to="/shop">Browse Products</PrimaryButton>
          </div>
        ) : null}
      </section>
    </>
  );
}
