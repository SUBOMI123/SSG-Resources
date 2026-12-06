import { ArrowRight, Search } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/store/PageHero";
import { RevealGroup, RevealItem } from "@/components/store/motion/Reveal";
import { ProductCard } from "@/components/store/ProductCard";
import { site } from "@/content/site";
import { listCategorySummaries, listStoreProducts } from "@/lib/storefront";

export const dynamic = "force-dynamic";

type ProductsPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  if (q?.trim()) {
    return {
      title: `Search results for ${q.trim()}`,
      robots: { index: false, follow: true },
      alternates: { canonical: "/products" },
    };
  }
  return {
    title: "Wholesale waterproofing catalogue",
    description: `Bitumen membranes, mineral cap rolls and primer supplied wholesale by ${site.name}. Specs for every product and trade quotes by volume.`,
    alternates: { canonical: "/products" },
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const products = await listStoreProducts({ query });
  const categories = await listCategorySummaries(query ? await listStoreProducts() : products);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]}
        eyebrow="Catalogue"
        title={query ? `Results for “${query}”` : "The trade"}
        accent={query ? undefined : "catalogue."}
        lead={
          query
            ? `${products.length} ${products.length === 1 ? "product" : "products"} found.`
            : "Everything we supply, with specs and where it goes. Prices are quoted by volume, so add what you need to a quote request."
        }
        image={{ src: "/images/site/warehouse-pallets.jpg", alt: "" }}
      >
        <form action="/products" className="s-search" role="search">
          <Search size={20} aria-hidden="true" />
          <label className="s-sr" htmlFor="catalogue-search">
            Search products
          </label>
          <input id="catalogue-search" name="q" defaultValue={query} placeholder="Search: membrane, 4 mm, primer…" />
          <button type="submit" className="s-btn s-btn-signal">
            Search
          </button>
        </form>
      </PageHero>

      <section className="s-section s-section-light">
        <div className="s-wrap">
          {!query ? (
            <nav className="s-tabs" aria-label="Product ranges">
              {categories.map((category) => (
                <a key={category.slug} href={`#cat-${category.slug}`}>
                  {category.name}
                  <span>{category.productCount}</span>
                </a>
              ))}
            </nav>
          ) : null}

          {query && products.length === 0 ? (
            <div className="s-empty">
              <h2 className="s-h3">Nothing matched “{query}”</h2>
              <p>
                Search by material or thickness, like “membrane” or “4 mm”. If you need something we don&apos;t list,
                ask in a quote request and we&apos;ll tell you if we can supply it.
              </p>
              <div className="s-btn-row">
                <Link href="/products" className="s-btn s-btn-dark">
                  See all products
                </Link>
                <Link href="/quote" className="s-btn s-btn-outline">
                  Ask in a quote request <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : query ? (
            <RevealGroup as="ul" className="s-pgrid">
              {products.map((product) => (
                <RevealItem as="li" key={product.slug}>
                  <ProductCard product={product} />
                </RevealItem>
              ))}
            </RevealGroup>
          ) : (
            categories.map((category) => (
              <section key={category.slug} id={`cat-${category.slug}`} className="s-cat-block" aria-labelledby={`h-${category.slug}`}>
                <header className="s-cat-head">
                  <h2 id={`h-${category.slug}`} className="s-display s-display-md">
                    {category.name}
                  </h2>
                  <p>{category.short}</p>
                  <Link href={`/categories/${category.slug}`} className="s-link-arrow">
                    About this range <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </header>
                <RevealGroup as="ul" className="s-pgrid">
                  {products
                    .filter((product) => product.category.slug === category.slug)
                    .map((product) => (
                      <RevealItem as="li" key={product.slug}>
                        <ProductCard product={product} />
                      </RevealItem>
                    ))}
                </RevealGroup>
              </section>
            ))
          )}
        </div>
      </section>
    </>
  );
}
