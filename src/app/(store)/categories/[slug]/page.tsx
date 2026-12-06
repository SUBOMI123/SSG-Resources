import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/store/Breadcrumbs";
import { ProductShelf } from "@/components/store/ProductShelf";
import { getCategory } from "@/content/catalog";
import { site } from "@/content/site";
import { clip, formatNaira } from "@/lib/format";
import { listStoreProducts } from "@/lib/storefront";

export const dynamic = "force-dynamic";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

async function load(slug: string) {
  const category = getCategory(slug);
  if (!category) return null;
  const products = await listStoreProducts({ category: slug });
  if (products.length === 0) return null;
  return { category, products };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await load(slug);
  if (!data) return { title: "Category not found", robots: { index: false } };

  const fromPrice = Math.min(...data.products.map((product) => product.price));
  const places = site.deliveryAreas.length ? ` Delivery to ${site.deliveryAreas.join(", ")}.` : "";
  return {
    title: `${data.category.name}: prices from ${formatNaira(fromPrice)}`,
    description: clip(`${data.category.intro}${places}`, 160),
    alternates: { canonical: `/categories/${slug}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const data = await load(slug);
  if (!data) notFound();

  const { category, products } = data;

  return (
    <div className="s-wrap">
      <header className="s-page-head">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: category.name, path: `/categories/${category.slug}` },
          ]}
        />
        <h1 className="s-h1">
          {category.name}
        </h1>
        <p className="s-lead">{category.intro}</p>
      </header>
      <div className="s-pad-bottom">
        <ProductShelf products={products} context={`cat-${category.slug}`} headingLevel={2} showCategory={false} />
      </div>
    </div>
  );
}
