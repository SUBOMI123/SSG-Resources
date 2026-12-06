import type { Metadata } from "next";

import { PageHero } from "@/components/store/PageHero";
import { QuoteForm } from "@/components/store/QuoteForm";
import { EXPANSION } from "@/content/marketing";
import { site } from "@/content/site";
import { listStoreProducts } from "@/lib/storefront";
import { getBusinessWhatsAppNumber } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Request a trade quote",
  description: `Send ${site.name} the products and quantities you need and get wholesale prices for waterproofing membranes, cap rolls and primer.`,
  alternates: { canonical: "/quote" },
};

type QuotePageProps = {
  searchParams: Promise<{ product?: string; interest?: string }>;
};

export default async function QuotePage({ searchParams }: QuotePageProps) {
  const { product, interest } = await searchParams;
  const products = await listStoreProducts();

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Request a quote", path: "/quote" },
        ]}
        eyebrow="Trade quote"
        title="Tell us the load."
        accent="We'll price it."
        lead="Pick the products and quantities, or describe the job. Prices depend on volume and delivery, so every order is quoted."
      />
      <section className="s-section s-section-light">
        <div className="s-wrap s-quote-grid">
          <QuoteForm
            businessName={site.name}
            products={products.map((p) => ({ slug: p.slug, name: p.name, unit: p.unit, category: p.category.name }))}
            interests={EXPANSION.map(({ slug, name }) => ({ slug, name }))}
            initialProduct={product}
            initialInterest={interest}
            whatsappDigits={getBusinessWhatsAppNumber()}
            email={site.email}
            phone={site.phone}
          />
          <aside className="s-quote-aside">
            <h2 className="s-h3">What helps us quote fast</h2>
            <ul className="s-ticks">
              <li>Roll counts per product, or the bill of quantities</li>
              <li>The roof or slab area, if you don&apos;t have roll counts yet</li>
              <li>Where it&apos;s going and when the crew needs it</li>
              <li>Whether you&apos;ll collect or need delivery</li>
            </ul>
            {site.minimumOrder ? (
              <p className="s-quote-min">
                <strong>Minimum order</strong>
                {site.minimumOrder}
              </p>
            ) : null}
          </aside>
        </div>
      </section>
    </>
  );
}
