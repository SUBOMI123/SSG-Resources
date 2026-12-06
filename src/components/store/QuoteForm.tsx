"use client";

import { Check, Minus, Plus, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

import { WhatsAppIcon } from "./WhatsAppIcon";

export interface QuoteProductOption {
  slug: string;
  name: string;
  unit: string | null;
  category: string;
}

export interface QuoteInterestOption {
  slug: string;
  name: string;
}

const BUYER_TYPES = ["Contractor / applicator", "Developer", "Building-material store", "Institution", "Other"];

/**
 * The trade quote request. It writes the request as a message and opens WhatsApp
 * (or email when WhatsApp isn't set up) so the sales team gets it in one place.
 */
export function QuoteForm({
  businessName,
  products,
  interests,
  initialProduct,
  initialInterest,
  whatsappDigits,
  email,
  phone,
}: {
  businessName: string;
  products: QuoteProductOption[];
  interests: QuoteInterestOption[];
  initialProduct?: string;
  initialInterest?: string;
  whatsappDigits: string | null;
  email: string | null;
  phone: string | null;
}) {
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    initialProduct && products.some((p) => p.slug === initialProduct) ? { [initialProduct]: 1 } : {},
  );
  const [picked, setPicked] = useState<string[]>(() =>
    initialInterest && interests.some((i) => i.slug === initialInterest) ? [initialInterest] : [],
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);

  const channel = whatsappDigits ? "whatsapp" : email ? "email" : null;
  const lines = useMemo(
    () => products.filter((product) => (quantities[product.slug] ?? 0) > 0),
    [products, quantities],
  );

  const setQty = (slug: string, value: number) =>
    setQuantities((current) => ({ ...current, [slug]: Math.max(0, Math.min(100000, Math.round(value) || 0)) }));

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const problems: string[] = [];
    if (!get("name")) problems.push("Add your name.");
    if (get("phone").replace(/\D/g, "").length < 10) problems.push("Add a phone number we can call back.");
    if (!get("location")) problems.push("Add the delivery city or state.");
    if (!lines.length && !picked.length && !get("message")) {
      problems.push("Pick at least one product with a quantity, or tell us what you need in the message.");
    }
    setErrors(problems);
    if (problems.length || !channel) return;

    const text = [
      `Trade quote request for ${businessName}`,
      "",
      `Name: ${get("name")}`,
      get("company") ? `Company: ${get("company")}` : null,
      `Buyer type: ${get("buyerType")}`,
      `Phone: ${get("phone")}`,
      get("email") ? `Email: ${get("email")}` : null,
      `Deliver to: ${get("location")}`,
      get("needBy") ? `Needed by: ${get("needBy")}` : null,
      "",
      lines.length ? "Products:" : null,
      ...lines.map((line) => {
        const qty = quantities[line.slug];
        const unit = line.unit ?? "unit";
        return `- ${line.name}: ${qty} ${qty === 1 ? unit : `${unit}s`}`;
      }),
      picked.length ? "" : null,
      picked.length ? "Also interested in (not yet stocked):" : null,
      ...interests.filter((i) => picked.includes(i.slug)).map((i) => `- ${i.name}`),
      get("message") ? "" : null,
      get("message") ? `Notes: ${get("message")}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    if (channel === "whatsapp") {
      window.open(`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    } else if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent("Trade quote request")}&body=${encodeURIComponent(text)}`;
    }
    setSent(channel);
  }

  if (!channel) {
    return (
      <div className="s-form-panel">
        <h2 className="s-h3">Quotes by phone for now</h2>
        <p>
          Online quote requests aren&apos;t switched on yet.
          {phone ? (
            <>
              {" "}
              Call <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a> with your quantities.
            </>
          ) : (
            " Contact the sales team with your quantities."
          )}
        </p>
      </div>
    );
  }

  return (
    <form className="s-form s-form-panel" onSubmit={handleSubmit} noValidate>
      <fieldset className="s-fieldset">
        <legend>
          <span className="s-step-chip">1</span> Products and quantities
        </legend>
        <ul className="s-qty-list">
          {products.map((product) => {
            const qty = quantities[product.slug] ?? 0;
            return (
              <li key={product.slug} className={qty > 0 ? "is-picked" : undefined}>
                <div className="s-qty-name">
                  <span>{product.name}</span>
                  <small>{product.category}</small>
                </div>
                <div className="s-qty-control">
                  <button type="button" onClick={() => setQty(product.slug, qty - (qty > 10 ? 10 : 1))} aria-label={`Fewer ${product.name}`} disabled={qty === 0}>
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={qty || ""}
                    placeholder="0"
                    onChange={(event) => setQty(product.slug, Number(event.target.value))}
                    aria-label={`Quantity of ${product.name}${product.unit ? `, in ${product.unit}s` : ""}`}
                  />
                  <button type="button" onClick={() => setQty(product.slug, qty + (qty >= 10 ? 10 : 1))} aria-label={`More ${product.name}`}>
                    <Plus size={16} aria-hidden="true" />
                  </button>
                  <span className="s-qty-unit">{product.unit ? `${product.unit}s` : "units"}</span>
                </div>
              </li>
            );
          })}
        </ul>

        {interests.length ? (
          <div className="s-interest">
            <p className="s-field-label">Also interested in (not stocked yet)</p>
            <ul className="s-chips s-chips-toggle">
              {interests.map((interest) => {
                const on = picked.includes(interest.slug);
                return (
                  <li key={interest.slug}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() =>
                        setPicked((current) => (on ? current.filter((s) => s !== interest.slug) : [...current, interest.slug]))
                      }
                    >
                      {on ? <Check size={14} aria-hidden="true" /> : null}
                      {interest.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </fieldset>

      <fieldset className="s-fieldset">
        <legend>
          <span className="s-step-chip">2</span> Your details
        </legend>
        <div className="s-field-grid">
          <label className="s-field">
            <span className="s-field-label">Full name *</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label className="s-field">
            <span className="s-field-label">Company</span>
            <input name="company" autoComplete="organization" />
          </label>
          <label className="s-field">
            <span className="s-field-label">Phone *</span>
            <input name="phone" type="tel" autoComplete="tel" required />
          </label>
          <label className="s-field">
            <span className="s-field-label">Email</span>
            <input name="email" type="email" autoComplete="email" />
          </label>
          <label className="s-field">
            <span className="s-field-label">You are a</span>
            <select name="buyerType" defaultValue={BUYER_TYPES[0]}>
              {BUYER_TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className="s-field">
            <span className="s-field-label">Deliver to (city or state) *</span>
            <input name="location" autoComplete="address-level2" required />
          </label>
          <label className="s-field">
            <span className="s-field-label">Needed by</span>
            <input name="needBy" placeholder="e.g. end of next month" />
          </label>
          <label className="s-field s-field-wide">
            <span className="s-field-label">Notes</span>
            <textarea name="message" rows={4} placeholder="Roof area, project name, anything else we should price in." />
          </label>
        </div>
      </fieldset>

      <AnimatePresence>
        {errors.length ? (
          <motion.ul
            className="s-form-errors"
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>

      <div className="s-form-submit">
        <button type="submit" className="s-btn s-btn-signal s-btn-lg">
          {channel === "whatsapp" ? <WhatsAppIcon /> : <Send size={18} aria-hidden="true" />}
          {channel === "whatsapp" ? "Send request on WhatsApp" : "Send request by email"}
        </button>
        <p className="s-small">
          {channel === "whatsapp"
            ? "Opens WhatsApp with your request written out. Press send there and the sales team replies with prices."
            : "Opens your email app with the request written out."}
        </p>
      </div>

      <AnimatePresence>
        {sent ? (
          <motion.p className="s-form-sent" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <Check size={18} aria-hidden="true" />
            {sent === "whatsapp"
              ? "WhatsApp opened with your request. If it didn't, check your pop-up blocker and press the button again."
              : "Your email app opened with the request. Send it from there."}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </form>
  );
}
