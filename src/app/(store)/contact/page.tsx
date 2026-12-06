import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/store/motion/Reveal";
import { PageHero } from "@/components/store/PageHero";
import { WhatsAppLink } from "@/components/store/WhatsAppLink";
import { buildWhatsAppLink, getWhatsAppDisplayNumber, isWhatsAppConfigured, site } from "@/content/site";

// Reads the WhatsApp number from the environment at request time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact the sales team",
  description: `Contact ${site.name} for wholesale prices, stock and delivery of waterproofing membranes and construction materials.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const address = [site.streetAddress, site.city, site.state].filter(Boolean).join(", ");
  type Row = { label: string; value: string | null; href?: string };
  const rows: Row[] = [
    isWhatsAppConfigured() ? ({ label: "WhatsApp", value: getWhatsAppDisplayNumber() } as Row) : null,
    site.phone ? { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, "")}` } : null,
    site.email ? { label: "Email", value: site.email, href: `mailto:${site.email}` } : null,
    address ? { label: "Warehouse", value: address } : null,
  ].filter((row): row is Row => row !== null);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        eyebrow="Sales team"
        title="Talk to"
        accent="the trade desk."
        lead="Prices, stock, lead times and delivery. WhatsApp is the fastest way to reach us."
      >
        <div className="s-btn-row">
          <WhatsAppLink className="s-btn s-btn-signal s-btn-lg" href={buildWhatsAppLink(`Hello ${site.name}, `)}>
            Message us on WhatsApp
          </WhatsAppLink>
          <Link href="/quote" className="s-btn s-btn-ghost s-btn-lg">
            Request a quote <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      {rows.length || site.openingHours.length ? (
        <section className="s-section s-section-light">
          <div className="s-wrap">
            <Reveal>
              <dl className="s-contact-grid">
                {rows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.href ? <a href={row.href}>{row.value}</a> : row.value}</dd>
                  </div>
                ))}
                {site.openingHours.length ? (
                  <div>
                    <dt>Opening hours</dt>
                    {site.openingHours.map((hours) => (
                      <dd key={hours}>{hours}</dd>
                    ))}
                  </div>
                ) : null}
              </dl>
            </Reveal>
          </div>
        </section>
      ) : null}
    </>
  );
}
