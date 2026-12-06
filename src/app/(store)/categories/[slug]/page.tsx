import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/store/PageHero";
import { RevealGroup, RevealItem } from "@/components/store/motion/Reveal";
import { ProductCard } from "@/components/store/ProductCard";
import { getCategory } from "@/content/catalog";
import { site } from "@/content/site";
import { clip } from "@/lib/format";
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
  return {
    title: `${data.category.name}, wholesale`,
    description: clip(`${data.category.intro} Trade quotes from ${site.name}.`, 160),
    alternates: { canonical: `/categories/${slug}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const data = await load(slug);
  if (!data) notFound();
  const { category, products } = data;

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: category.name, path: `/categories/${category.slug}` },
        ]}
        eyebrow={`${products.length} ${products.length === 1 ? "product" : "products"}`}
        title={category.name}
        lead={category.intro}
        image={category.image}
      >
        <div className="s-btn-row">
          <Link href="/quote" className="s-btn s-btn-signal s-btn-lg">
            Quote this range <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      <section className="s-section s-section-light">
        <div className="s-wrap">
          <RevealGroup as="ul" className="s-pgrid">
            {products.map((product, index) => (
              <RevealItem as="li" key={product.slug}>
                <ProductCard product={product} priority={index < 3} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
