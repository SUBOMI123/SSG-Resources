import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/store/Breadcrumbs";
import { WhatsAppIcon } from "@/components/store/WhatsAppIcon";
import { buildWhatsAppLink, getWhatsAppDisplayNumber, isWhatsAppConfigured, site } from "@/content/site";

// Reads the WhatsApp number from the environment at request time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} on WhatsApp for orders, prices, stock and delivery of construction and waterproofing materials.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const address = [site.streetAddress, site.city, site.state].filter(Boolean).join(", ");

  return (
    <div className="s-wrap">
      <header className="s-page-head">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]}
        />
        <h1 className="s-h1">Contact us</h1>
        <p className="s-lead">
          WhatsApp is the fastest way to reach the team about prices, stock, an order or delivery.
        </p>
      </header>

      <div className="s-prose">
        <a
          className="s-btn s-btn-lg"
          href={buildWhatsAppLink(`Hello ${site.name}, `)}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon />
          Message us on WhatsApp
        </a>

        <dl className="s-facts s-stack-top">
          {isWhatsAppConfigured() ? (
            <div>
              <dt>WhatsApp</dt>
              <dd>{getWhatsAppDisplayNumber()}</dd>
            </div>
          ) : null}
          {site.phone ? (
            <div>
              <dt>Phone</dt>
              <dd>
                <a className="s-link" href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>
                  {site.phone}
                </a>
              </dd>
            </div>
          ) : null}
          {site.email ? (
            <div>
              <dt>Email</dt>
              <dd>
                <a className="s-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
          ) : null}
          {address ? (
            <div>
              <dt>Address</dt>
              <dd>{address}</dd>
            </div>
          ) : null}
          {site.openingHours.length ? (
            <div>
              <dt>Opening hours</dt>
              {site.openingHours.map((hours) => (
                <dd key={hours}>{hours}</dd>
              ))}
            </div>
          ) : null}
        </dl>
      </div>
    </div>
  );
}
