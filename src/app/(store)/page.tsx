import type { Metadata } from "next";
import Link from "next/link";

import { buildWhatsAppLink, site } from "@/content/site";
import { JsonLd, organizationData } from "@/components/store/JsonLd";
import { ProductShelf } from "@/components/store/ProductShelf";
import { fromPriceDetail, RoofSection, type RoofLayerLabel } from "@/components/store/RoofSection";
import { WhatsAppIcon } from "@/components/store/WhatsAppIcon";
import { formatNaira } from "@/lib/format";
import { listCategorySummaries, listStoreProducts } from "@/lib/storefront";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: `${site.name}: waterproofing membranes, primer and building materials` },
  description: site.description,
  alternates: { canonical: "/" },
};

const QUOTE_MESSAGE = [
  `Hello ${site.name}, I'd like a price for a waterproofing job.`,
  "",
  "Roof area (m², or length × width):",
  "Exposed to the sun or covered:",
  "Site location:",
].join("\n");

export default async function HomePage() {
  const products = await listStoreProducts();
  const categories = await listCategorySummaries(products);
  const byLayer = (layer: RoofLayerLabel["layer"]) => categories.find((category) => category.roofLayer === layer);

  const layerLabels: RoofLayerLabel[] = (["cap", "membrane", "primer"] as const).map((layer) => {
    const category = byLayer(layer);
    const fallbackName = { cap: "Mineral-finish roll", membrane: "Membrane", primer: "Primer" }[layer];
    return category
      ? {
          layer,
          name: category.name,
          detail: fromPriceDetail(category.fromPrice, ""),
          href: `/categories/${category.slug}`,
        }
      : { layer, name: fallbackName, detail: "Ask us on WhatsApp" };
  });
  layerLabels.push({ layer: "slab", name: "Your concrete slab", detail: "Clean and dry before priming" });

  const membranes = byLayer("membrane");
  const hasFacts = site.deliveryAreas.length > 0 || site.deliveryNotes.length > 0 || site.paymentMethods.length > 0;

  return (
    <>
      <JsonLd data={organizationData()} />

      <section className="s-hero" aria-labelledby="hero-title">
        <div className="s-wrap s-hero-grid">
          <h1 id="hero-title" className="s-h1">
            Waterproofing and building materials, delivered to your site.
          </h1>
          <div className="s-hero-copy">
            <p className="s-lead">
              Membrane rolls, mineral-finish rolls and primer, with the price and stock shown up front. Add what
              the job needs and send the order to our team on WhatsApp.
            </p>
            <div className="s-btn-row">
              <Link
                href={membranes ? `/categories/${membranes.slug}` : "/products"}
                className="s-btn s-btn-lg"
              >
                Shop waterproofing
              </Link>
              <Link href="/products" className="s-btn s-btn-outline s-btn-lg">
                See all products
              </Link>
            </div>
          </div>

          <RoofSection labels={layerLabels} />
        </div>
      </section>

      <section className="s-section" aria-labelledby="categories-title">
        <div className="s-wrap">
          <div className="s-section-head">
            <h2 id="categories-title" className="s-h2">
              Shop by material
            </h2>
          </div>
          <ul className="s-catlist">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/categories/${category.slug}`} className="s-catrow">
                  <span className="s-h3">{category.name}</span>
                  <p className="s-muted">{category.short}</p>
                  <span className="s-catrow-meta">
                    {category.fromPrice !== null ? (
                      <strong className="s-num">From {formatNaira(category.fromPrice)}</strong>
                    ) : null}
                    {category.productCount} {category.productCount === 1 ? "product" : "products"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="s-section" aria-labelledby="products-title">
        <div className="s-wrap">
          <div className="s-section-head">
            <h2 id="products-title" className="s-h2">
              Products and prices
            </h2>
            <Link href="/products" className="s-link">
              See all products
            </Link>
          </div>
          <ProductShelf products={products.slice(0, 8)} context="home" />
        </div>
      </section>

      <section className="s-section" aria-labelledby="steps-title">
        <div className="s-wrap">
          <div className="s-section-head">
            <h2 id="steps-title" className="s-h2">
              How ordering works
            </h2>
          </div>
          <ol className="s-steps">
            <li>
              <h3 className="s-h3">Add what you need</h3>
              <p className="s-muted">Pick products and quantities. You see every price before you order.</p>
            </li>
            <li>
              <h3 className="s-h3">Send the order</h3>
              <p className="s-muted">
                Give your name, phone and site address. We save the order and open WhatsApp with it written out.
              </p>
            </li>
            <li>
              <h3 className="s-h3">Confirm with our team</h3>
              <p className="s-muted">We reply on WhatsApp to confirm payment and arrange delivery to your site.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="s-band" aria-labelledby="bulk-title">
        <div className="s-wrap s-band-grid">
          <div>
            <h2 id="bulk-title" className="s-h2">
              Doing a whole roof?
            </h2>
            <p>
              Send us the size of the roof and where the site is, and we&apos;ll reply with a price for the whole
              job. Have these ready:
            </p>
            <ul>
              <li>Roof area in square metres, or its length and width</li>
              <li>Whether the roof is open to the sun or covered</li>
              <li>The site location</li>
            </ul>
          </div>
          <div>
            <a className="s-btn s-btn-lg" href={buildWhatsAppLink(QUOTE_MESSAGE)} target="_blank" rel="noreferrer">
              <WhatsAppIcon />
              Ask for a quote on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {hasFacts ? (
        <section className="s-section" aria-labelledby="facts-title">
          <div className="s-wrap">
            <div className="s-section-head">
              <h2 id="facts-title" className="s-h2">
                Delivery and payment
              </h2>
              <Link href="/delivery" className="s-link">
                Delivery and payment details
              </Link>
            </div>
            <dl className="s-facts">
              {site.deliveryAreas.length ? (
                <div>
                  <dt>Where we deliver</dt>
                  <dd>{site.deliveryAreas.join(", ")}</dd>
                </div>
              ) : null}
              {site.deliveryNotes.length ? (
                <div>
                  <dt>Delivery</dt>
                  {site.deliveryNotes.map((note) => (
                    <dd key={note}>{note}</dd>
                  ))}
                </div>
              ) : null}
              {site.paymentMethods.length ? (
                <div>
                  <dt>Ways to pay</dt>
                  {site.paymentMethods.map((method) => (
                    <dd key={method}>{method}</dd>
                  ))}
                </div>
              ) : null}
            </dl>
          </div>
        </section>
      ) : null}
    </>
  );
}
