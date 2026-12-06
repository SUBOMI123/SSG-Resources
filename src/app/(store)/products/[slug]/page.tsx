import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AddToOrder } from "@/components/store/AddToOrder";
import { Breadcrumbs } from "@/components/store/Breadcrumbs";
import { JsonLd, productData } from "@/components/store/JsonLd";
import { ProductShelf, StockStatus } from "@/components/store/ProductShelf";
import { bandFor, ProductVisual } from "@/components/store/ProductVisual";
import { WhatsAppIcon } from "@/components/store/WhatsAppIcon";
import { buildWhatsAppLink, site } from "@/content/site";
import { clip, formatNaira, formatUnit, STOCK_LABEL } from "@/lib/format";
import { getStoreProduct, listStoreProducts } from "@/lib/storefront";

export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStoreProduct(slug);
  if (!product) return { title: "Product not found", robots: { index: false } };

  const price = `${formatNaira(product.price)} ${formatUnit(product.unit)}`;
  const description = `${product.name}, ${price}. ${STOCK_LABEL[product.stock]}. ${
    product.summary || product.category.short
  } Order online and confirm on WhatsApp.`;

  return {
    title: `${product.name}: ${formatNaira(product.price)}`,
    description: clip(description, 160),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name}, ${price}`,
      description: product.summary,
      url: `/products/${product.slug}`,
      images: [
        product.image
          ? { url: product.image.src, width: product.image.width, height: product.image.height, alt: product.image.alt }
          : { url: `/og/products/${product.slug}`, width: 1200, height: 630, alt: product.name },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getStoreProduct(slug);
  if (!product) notFound();

  const related = (await listStoreProducts({ category: product.category.slug })).filter(
    (item) => item.slug !== product.slug,
  );
  const unitLabel = formatUnit(product.unit);
  const askLink = buildWhatsAppLink(
    `Hello ${site.name}, I have a question about ${product.name} (${formatNaira(product.price)} ${unitLabel}).`,
  );

  return (
    <div className="s-wrap">
      <JsonLd data={productData(product)} />

      <article className="s-product">
        <div className="s-product-art">
          <ProductVisual product={product} context="detail" sizes="(max-width: 1023px) 100vw, 700px" priority />
        </div>

        <div className="s-product-info">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: product.category.name, path: `/categories/${product.category.slug}` },
              { name: product.name, path: `/products/${product.slug}` },
            ]}
          />
          <h1 className="s-h1">{product.name}</h1>
          {product.summary ? <p className="s-lead">{product.summary}</p> : null}

          <div className="s-buybox">
            <p className="s-price">
              {formatNaira(product.price)}
              <small>{unitLabel}</small>
            </p>
            <StockStatus stock={product.stock} />

            {product.stock === "out" ? (
              <div className="s-btn-row s-stack-top">
                <a className="s-btn s-btn-lg" href={askLink} target="_blank" rel="noreferrer">
                  <WhatsAppIcon />
                  Ask when it&apos;s back on WhatsApp
                </a>
              </div>
            ) : (
              <AddToOrder
                product={{
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  unit: product.unit,
                  drawing: product.drawing,
                  thicknessMm: product.thicknessMm,
                  band: bandFor(product),
                  image: product.image,
                }}
              />
            )}

            {product.stock !== "out" ? (
              <p className="s-small s-muted s-stack-top">
                Need a lot of these, or not sure how many?{" "}
                <a className="s-link" href={askLink} target="_blank" rel="noreferrer">
                  Ask us on WhatsApp
                </a>
              </p>
            ) : null}
          </div>

          <dl className="s-spec">
            <div>
              <dt>Category</dt>
              <dd>{product.category.name}</dd>
            </div>
            {product.specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
            <div>
              <dt>Sold</dt>
              <dd>{product.unit ? `By the ${product.unit}` : "Each"}</dd>
            </div>
          </dl>
          <p className="s-small s-muted s-spec-gap">{product.category.intro}</p>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="s-section s-related" aria-labelledby="related-title">
          <div className="s-section-head">
            <h2 id="related-title" className="s-h2">
              More {product.category.name.toLowerCase()}
            </h2>
          </div>
          <ProductShelf products={related} context="related" showCategory={false} />
        </section>
      ) : null}
    </div>
  );
}
