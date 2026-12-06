import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/store/Breadcrumbs";
import { JsonLd, productData } from "@/components/store/JsonLd";
import { Carousel } from "@/components/store/motion/Carousel";
import { Reveal } from "@/components/store/motion/Reveal";
import { ProductCard, ProductImage } from "@/components/store/ProductCard";
import { WhatsAppLink } from "@/components/store/WhatsAppLink";
import { SOLUTIONS } from "@/content/marketing";
import { buildWhatsAppLink, site } from "@/content/site";
import { clip } from "@/lib/format";
import { getStoreProduct, listStoreProducts } from "@/lib/storefront";

export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStoreProduct(slug);
  if (!product) return { title: "Product not found", robots: { index: false } };

  const description = `${product.name}. ${product.summary || product.category.short} Wholesale supply and trade quotes from ${site.name}.`;
  return {
    title: `${product.name}, wholesale`,
    description: clip(description, 160),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: product.name,
      description: product.summary,
      url: `/products/${product.slug}`,
      images: [{ url: `/og/products/${product.slug}`, width: 1200, height: 630, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getStoreProduct(slug);
  if (!product) notFound();

  const related = (await listStoreProducts()).filter((item) => item.slug !== product.slug);
  const askLink = buildWhatsAppLink(`Hello ${site.name}, I'd like a trade price for ${product.name}. Quantity: `);
  const solutions = SOLUTIONS.filter((solution) =>
    solution.buildUp.some((layer) => {
      const l = layer.toLowerCase();
      if (product.kind === "primer") return l.includes("primer");
      if (product.kind === "mineral") return l.includes("mineral");
      if (product.kind === "membrane" && product.thicknessMm) return l.includes(`${product.thicknessMm} mm`) || l.includes(`–${product.thicknessMm} mm`);
      return false;
    }),
  );

  return (
    <>
      <JsonLd data={productData(product)} />

      <section className="s-product-hero">
        <div className="s-wrap">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: product.category.name, path: `/categories/${product.category.slug}` },
              { name: product.name, path: `/products/${product.slug}` },
            ]}
          />
          <div className="s-product-grid">
            <Reveal className="s-product-media">
              <ProductImage product={product} sizes="(max-width: 900px) 100vw, 640px" priority />
              {product.thicknessMm ? <span className="s-feature-tag">{product.thicknessMm} mm</span> : null}
            </Reveal>

            <Reveal className="s-product-info" delay={0.1}>
              <p className="s-eyebrow">{product.category.name}</p>
              <h1 className="s-display s-display-lg">{product.name}</h1>
              <p className="s-product-lead">{product.summary}</p>

              <dl className="s-keyfacts">
                {product.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
                <div>
                  <dt>Supplied</dt>
                  <dd>{product.unit ? `By the ${product.unit}, in pallet loads` : "In trade quantities"}</dd>
                </div>
                <div>
                  <dt>Availability</dt>
                  <dd className={product.stock === "in" ? "s-ok" : undefined}>
                    {product.stock === "in" ? (
                      <>
                        <Check size={16} aria-hidden="true" /> In stock
                      </>
                    ) : (
                      "On order: ask for lead time"
                    )}
                  </dd>
                </div>
              </dl>

              {product.uses.length ? (
                <div className="s-product-uses">
                  <p className="s-field-label">Used for</p>
                  <ul className="s-chips">
                    {product.uses.map((use) => (
                      <li key={use}>{use}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="s-btn-row">
                <Link href={`/quote?product=${product.slug}`} className="s-btn s-btn-signal s-btn-lg">
                  Request trade price <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
                <WhatsAppLink className="s-btn s-btn-ghost s-btn-lg" href={askLink}>
                  Ask on WhatsApp
                </WhatsAppLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="s-section s-section-light">
        <div className="s-wrap s-product-detail">
          <Reveal>
            <p className="s-eyebrow">About this range</p>
            <h2 className="s-display s-display-md">{product.category.name}</h2>
            <p className="s-prose-lead">{product.category.intro}</p>
          </Reveal>
          {solutions.length ? (
            <Reveal className="s-buildups" delay={0.1}>
              <p className="s-eyebrow">Where it goes</p>
              {solutions.map((solution) => (
                <Link key={solution.slug} href={`/solutions#${solution.slug}`} className="s-buildup-mini">
                  <strong>{solution.name}</strong>
                  <ol>
                    {solution.buildUp.map((layer) => (
                      <li key={layer}>{layer}</li>
                    ))}
                  </ol>
                </Link>
              ))}
            </Reveal>
          ) : null}
        </div>
      </section>

      {related.length ? (
        <section className="s-section s-section-light s-section-tight" aria-labelledby="related-title">
          <div className="s-wrap">
            <h2 id="related-title" className="s-display s-display-md s-related-title">
              Order it with
            </h2>
            <Carousel label="Related products">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </Carousel>
          </div>
        </section>
      ) : null}
    </>
  );
}
