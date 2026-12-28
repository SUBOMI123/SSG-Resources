import { getSiteUrl, hasAddress, site } from "@/content/site";
import type { StoreProduct } from "@/lib/storefront";

/** Renders structured data. `<` is escaped so content can't close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function absoluteUrl(path: string): string {
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Tells search engines the site's name, which Google shows above the result. */
export function websiteData(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: site.name,
    alternateName: [site.legalName, "SSG Global"],
    url: absoluteUrl("/"),
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function organizationData(): Record<string, unknown> {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": hasAddress() ? "WholesaleStore" : "Organization",
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    legalName: site.legalName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/brand/ssg-logo.png"),
    description: site.description,
  };

  if (hasAddress()) {
    base.address = {
      "@type": "PostalAddress",
      streetAddress: site.streetAddress,
      addressLocality: site.city,
      addressRegion: site.state ?? undefined,
      addressCountry: "NG",
    };
  }
  if (site.phone) base.telephone = site.phone;
  if (site.email) base.email = site.email;
  if (site.deliveryAreas.length) {
    base.areaServed = site.deliveryAreas.map((name) => ({ "@type": "Place", name }));
  }
  if (site.socialProfiles.length) base.sameAs = site.socialProfiles;

  return base;
}

export function productData(product: StoreProduct): Record<string, unknown> {
  const url = absoluteUrl(`/products/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    sku: product.sku,
    description: product.summary || product.category.intro,
    category: product.category.name,
    url,
    image: product.image ? absoluteUrl(product.image.src) : absoluteUrl(`/og/products/${product.slug}`),
    // Wholesale prices are quoted, not published, so there is no Offer price here.
    ...(product.specs.length
      ? {
          additionalProperty: product.specs.map((spec) => ({
            "@type": "PropertyValue",
            name: spec.label,
            value: spec.value,
          })),
        }
      : {}),
  };
}

export function breadcrumbData(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
