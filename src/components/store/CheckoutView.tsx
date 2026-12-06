"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { formatNaira } from "@/lib/format";

import { useCart } from "./cart";
import { blockingLines } from "./CartView";
import { useFreshPrices } from "./useFreshPrices";

type FieldName = "customer_name" | "customer_phone" | "customer_email" | "delivery_address";
type FieldErrors = Partial<Record<FieldName, string>>;

function validate(form: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const name = String(form.get("customer_name") ?? "").trim();
  const phone = String(form.get("customer_phone") ?? "").replace(/\D/g, "");
  const email = String(form.get("customer_email") ?? "").trim();
  const address = String(form.get("delivery_address") ?? "").trim();

  if (!name) errors.customer_name = "Enter your name.";
  if (phone.length < 10) errors.customer_phone = "Enter a phone number we can reach you on WhatsApp, like 0803 123 4567.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.customer_email = "Check the email address, or leave it empty.";
  if (address.length < 8) errors.delivery_address = "Enter the full site address, with the area and city.";
  return errors;
}

export function CheckoutView() {
  const router = useRouter();
  const { lines, ready, subtotal, clear } = useCart();
  const { info } = useFreshPrices();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (!ready) {
    return <div className="s-empty" aria-busy="true" />;
  }

  if (lines.length === 0) {
    return (
      <div className="s-empty">
        <h2 className="s-h2">Your order is empty</h2>
        <p>Add products first, then come back here to send the order.</p>
        <Link href="/products" className="s-btn s-btn-lg">
          Browse products
        </Link>
      </div>
    );
  }

  const blocked = blockingLines(lines, info);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    // Bots fill every field; people never see this one.
    if (String(form.get("company_website") ?? "")) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);
    setFormError(null);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      (event.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: String(form.get("customer_name")).trim(),
          customer_phone: String(form.get("customer_phone")).trim(),
          customer_email: String(form.get("customer_email") ?? "").trim(),
          delivery_address: String(form.get("delivery_address")).trim(),
          notes: String(form.get("notes") ?? "").trim(),
          items: lines.map((line) => ({ product_slug: line.slug, quantity: line.quantity })),
        }),
      });
      const data = (await response.json()) as { order?: { reference: string }; message?: string; error?: string };

      if (!response.ok || !data.order) {
        setFormError(
          data.message ??
            data.error ??
            "The order wasn't saved. Check your connection and try again, or send it to us on WhatsApp.",
        );
        setSaving(false);
        return;
      }

      clear();
      router.push(`/checkout/success?reference=${encodeURIComponent(data.order.reference)}`);
    } catch {
      setFormError("The order wasn't saved because the connection dropped. Try again.");
      setSaving(false);
    }
  }

  return (
    <div className="s-two-col">
      <form className="s-form" onSubmit={handleSubmit} noValidate aria-describedby={formError ? "form-error" : undefined}>
        {formError ? (
          <p id="form-error" className="s-alert" role="alert">
            {formError}
          </p>
        ) : null}

        <Field name="customer_name" label="Your name" autoComplete="name" error={errors.customer_name} />
        <Field
          name="customer_phone"
          label="Phone number on WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0803 123 4567"
          error={errors.customer_phone}
        />
        <Field
          name="delivery_address"
          label="Site delivery address"
          multiline
          autoComplete="street-address"
          hint="Street, area and city. Add a landmark if the site is hard to find."
          error={errors.delivery_address}
        />
        <Field
          name="customer_email"
          label="Email"
          optional
          type="email"
          autoComplete="email"
          hint="For a copy of the invoice."
          error={errors.customer_email}
        />
        <Field name="notes" label="Notes for the team" optional multiline hint="Delivery times, access, or anything else." />

        <div className="s-honeypot" aria-hidden="true">
          <label htmlFor="company_website">Leave this empty</label>
          <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <button type="submit" className="s-btn s-btn-lg s-btn-block" disabled={saving || blocked.length > 0}>
            {saving ? "Saving your order…" : "Save order and open WhatsApp"}
          </button>
          <p className="s-small s-muted s-stack-top">
            We save the order and reserve the stock, then you send it to our team on WhatsApp to confirm payment and
            delivery.
          </p>
        </div>
      </form>

      <aside className="s-panel" aria-labelledby="checkout-summary-title">
        <h2 id="checkout-summary-title" className="s-h3">
          Your order
        </h2>
        <ul className="s-summary s-stack-top">
          {lines.map((line) => (
            <li key={line.slug}>
              <div>
                <span>
                  {line.name} <span className="s-muted">× {line.quantity}</span>
                </span>
                <span className="s-num">{formatNaira(line.price * line.quantity)}</span>
              </div>
            </li>
          ))}
        </ul>
        <dl className="s-summary">
          <div className="s-summary-total">
            <dt>Total before delivery</dt>
            <dd className="s-num">{formatNaira(subtotal)}</dd>
          </div>
        </dl>
        {blocked.length > 0 ? (
          <p className="s-small s-field-error s-stack-top">
            Some products are no longer available.{" "}
            <Link href="/cart" className="s-link">
              Update your order
            </Link>
          </p>
        ) : (
          <p className="s-small s-stack-top">
            <Link href="/cart" className="s-link">
              Change quantities
            </Link>
          </p>
        )}
      </aside>
    </div>
  );
}

function Field({
  name,
  label,
  error,
  hint,
  optional,
  multiline,
  ...input
}: {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  multiline?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const describedBy = [hint ? `${name}-hint` : null, error ? `${name}-error` : null].filter(Boolean).join(" ");
  const shared = {
    id: name,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    required: !optional,
  };

  return (
    <div className="s-field" data-invalid={error ? "true" : undefined}>
      <label htmlFor={name}>
        {label} {optional ? <span>(optional)</span> : null}
      </label>
      {hint ? (
        <p id={`${name}-hint`} className="s-field-hint">
          {hint}
        </p>
      ) : null}
      {multiline ? (
        <textarea {...shared} rows={3} autoComplete={input.autoComplete} />
      ) : (
        <input {...shared} {...input} />
      )}
      {error ? (
        <p id={`${name}-error`} className="s-field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
