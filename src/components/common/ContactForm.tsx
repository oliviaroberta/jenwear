import { useMemo, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { businessContent } from "@/business";
import { PrimaryButton } from "./Buttons";

type Fields = {
  name: string;
  phone: string;
  email: string;
  message: string;
  website: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const MAX_NAME_LENGTH = 100;
const MAX_PHONE_LENGTH = 30;
const MAX_EMAIL_LENGTH = 254;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9().\-\s]{7,30}$/;

const initial: Fields = {
  name: "",
  phone: "",
  email: "",
  message: "",
  website: "",
};

function hasEnoughDigits(value: string) {
  return value.replace(/\D/g, "").length >= 7;
}

function validate(values: Fields): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = "Please enter your full name.";
  else if (name.length > MAX_NAME_LENGTH)
    errors.name = "Full name must be 100 characters or fewer.";

  if (!PHONE_PATTERN.test(phone) || !hasEnoughDigits(phone)) {
    errors.phone = "Please enter a valid phone number.";
  } else if (phone.length > MAX_PHONE_LENGTH) {
    errors.phone = "Phone number must be 30 characters or fewer.";
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else if (email.length > MAX_EMAIL_LENGTH) {
    errors.email = "Email address must be 254 characters or fewer.";
  }

  if (message.length < MIN_MESSAGE_LENGTH) {
    errors.message =
      "Please share a little more detail (10 characters minimum).";
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = "Message must be 2,000 characters or fewer.";
  }

  return errors;
}

const fieldClass =
  "w-full rounded-button border bg-surface px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none md:text-sm";

/** Frontend-only contact form. No backend is connected by design. */
export function ContactForm() {
  const [values, setValues] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [sentMessage, setSentMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const startedAt = useMemo(() => String(Date.now()), []);

  const update = (key: keyof Fields, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (sentMessage) setSentMessage("");
    if (submitError) setSubmitError("");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError("");
    setSentMessage("");

    try {
      const payload = {
        fullName: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        website: values.website.trim(),
        startedAt,
      };

      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        message?: string;
        success?: boolean;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || businessContent.copy.contact.enquiryFailure,
        );
      }

      setSentMessage(
        result.message || "Your enquiry has been sent successfully.",
      );
      setValues(initial);
      setErrors({});
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We couldn’t send your enquiry right now. Please try again or contact us on WhatsApp.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const fields: {
    key: keyof Fields;
    label: string;
    type: string;
    placeholder: string;
    autoComplete: string;
  }[] = [
    {
      key: "name",
      label: "Full name",
      type: "text",
      placeholder: "Ama Serwaa",
      autoComplete: "name",
    },
    {
      key: "phone",
      label: "Phone number",
      type: "tel",
      placeholder: "020 000 0000",
      autoComplete: "tel",
    },
    {
      key: "email",
      label: "Email address",
      type: "email",
      placeholder: "you@example.com",
      autoComplete: "email",
    },
  ];

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <div
        className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      {fields.map((field) => (
        <div key={field.key}>
          <label
            htmlFor={field.key}
            className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground"
          >
            {field.label}
          </label>
          <input
            id={field.key}
            name={field.key}
            type={field.type}
            autoComplete={field.autoComplete}
            placeholder={field.placeholder}
            value={values[field.key]}
            onChange={(event) => update(field.key, event.target.value)}
            aria-invalid={Boolean(errors[field.key])}
            aria-describedby={
              errors[field.key] ? `${field.key}-error` : undefined
            }
            className={`${fieldClass} ${errors[field.key] ? "border-destructive" : "border-border"}`}
          />
          {errors[field.key] ? (
            <p
              id={`${field.key}-error`}
              role="alert"
              className="mt-2 text-xs text-destructive"
            >
              {errors[field.key]}
            </p>
          ) : null}
        </div>
      ))}

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us the product, delivery area or order help you need."
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${fieldClass} resize-y ${errors.message ? "border-destructive" : "border-border"}`}
        />
        {errors.message ? (
          <p
            id="message-error"
            role="alert"
            className="mt-2 text-xs text-destructive"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <PrimaryButton type="submit" fullWidth disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send Enquiry"}
      </PrimaryButton>

      <p aria-live="polite" className="min-h-5 text-xs text-muted-foreground">
        {sentMessage ? (
          <span className="inline-flex items-center gap-2 text-foreground">
            <Check className="h-4 w-4 text-accent" aria-hidden="true" />
            {sentMessage}
          </span>
        ) : submitError ? (
          <span className="text-destructive">{submitError}</span>
        ) : null}
      </p>
    </form>
  );
}
