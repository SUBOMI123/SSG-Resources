import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/content/site";
import { listCategorySummaries, listStoreProducts } from "@/lib/storefront";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const products = await listStoreProducts();
  const categories = await listCategorySummaries(products);
  const latest = products.reduce<Date | undefined>(
    (max, product) => (!max || product.updatedAt > max ? product.updatedAt : max),
    undefined,
  );

  return [
    { url: `${base}/`, lastModified: latest, changeFrequency: "daily", priority: 1 },
    { url: `${base}/products`, lastModified: latest, changeFrequency: "daily", priority: 0.9 },
    ...categories.map((category) => ({
      url: `${base}/categories/${category.slug}`,
      lastModified: latest,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `${base}/products/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    { url: `${base}/solutions`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/trade`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/quote`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/delivery`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.4 },
  ];
}
