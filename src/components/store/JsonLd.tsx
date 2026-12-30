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

/**
 * Product pages are marked up as an ItemPage, not a schema.org Product. Google treats
 * Product markup as a request for product rich results, which need a price, reviews or
 * a rating, and flags pages without one as invalid. SSG quotes prices instead of
 * publishing them and has no reviews, so Product would always fail. Never add a price,
 * review or rating here that isn't real: fake review markup earns a manual penalty.
 */
export function productData(product: StoreProduct): Record<string, unknown> {
  const url = absoluteUrl(`/products/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "@id": `${url}#page`,
    name: product.name,
    description: product.summary || product.category.intro,
    url,
    primaryImageOfPage: product.image ? absoluteUrl(product.image.src) : absoluteUrl(`/og/products/${product.slug}`),
    isPartOf: { "@id": absoluteUrl("/#website") },
    publisher: { "@id": absoluteUrl("/#organization") },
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
