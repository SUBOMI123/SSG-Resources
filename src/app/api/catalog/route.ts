import { NextResponse } from "next/server";

import { listStoreProducts } from "@/lib/storefront";

/**
 * Public prices and stock status for the order page, so a saved order shows today's prices.
 * GET /api/catalog?slugs=a,b. Never returns stock counts.
 */
export async function GET(request: Request) {
  const slugs = new URL(request.url).searchParams
    .get("slugs")
    ?.split(",")
    .map((slug) => slug.trim())
    .filter(Boolean)
    .slice(0, 100);

  const products = await listStoreProducts();
  const wanted = slugs?.length ? products.filter((product) => slugs.includes(product.slug)) : products;

  return NextResponse.json({
    products: wanted.map((product) => ({
      slug: product.slug,
      name: product.name,
      price: product.price,
      unit: product.unit,
      stock: product.stock,
    })),
  });
}
