import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/store/Breadcrumbs";
import { ProductShelf } from "@/components/store/ProductShelf";
import { WhatsAppIcon } from "@/components/store/WhatsAppIcon";
import { buildWhatsAppLink, site } from "@/content/site";
import { listCategorySummaries, listStoreProducts } from "@/lib/storefront";

export const dynamic = "force-dynamic";

type ProductsPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const query = q?.trim();
  if (query) {
    return {
      title: `Search results for ${query}`,
      robots: { index: false, follow: true },
      alternates: { canonical: "/products" },
    };
  }
  return {
    title: "All products and prices",
    description: `Every product ${site.name} has for sale, with today's price and whether it's in stock. Order online and confirm on WhatsApp.`,
    alternates: { canonical: "/products" },
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const products = await listStoreProducts({ query });

  if (query) {
    return (
      <div className="s-wrap">
        <header className="s-page-head">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: "Search", path: `/products?q=${encodeURIComponent(query)}` },
            ]}
          />
          <h1 className="s-h1">
            Results for “{query}”
          </h1>
          <p className="s-lead">
            {products.length === 0
              ? "Nothing matched."
              : `${products.length} ${products.length === 1 ? "product" : "products"} found.`}
          </p>
        </header>

        {products.length === 0 ? (
          <div className="s-empty">
            <h2 className="s-h3">Try a shorter search, or ask us</h2>
            <p>
              Search by material or thickness, like “membrane” or “4 mm”. If you need something we don&apos;t list,
              ask on WhatsApp and we&apos;ll tell you if we can get it.
            </p>
            <div className="s-btn-row">
              <Link href="/products" className="s-btn">
                See all products
              </Link>
              <a
                className="s-btn s-btn-outline"
                href={buildWhatsAppLink(`Hello ${site.name}, do you have ${query}?`)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="s-pad-bottom">
            <ProductShelf products={products} context="search" headingLevel={2} />
          </div>
        )}
      </div>
    );
  }

  const categories = await listCategorySummaries(products);

  return (
    <div className="s-wrap">
      <header className="s-page-head">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]}
        />
        <h1 className="s-h1">
          All products and prices
        </h1>
        <p className="s-lead">
          Prices are per unit in Naira. Add what you need and send the order to our team on WhatsApp.
        </p>
      </header>

      {categories.map((category) => (
        <section key={category.slug} className="s-section" aria-labelledby={`cat-${category.slug}`}>
          <div className="s-section-head">
            <div>
              <h2 id={`cat-${category.slug}`} className="s-h2">
                {category.name}
              </h2>
              <p className="s-muted s-section-sub">
                {category.short}
              </p>
            </div>
            <Link href={`/categories/${category.slug}`} className="s-link">
              About {category.name.toLowerCase()}
            </Link>
          </div>
          <ProductShelf
            products={products.filter((product) => product.category.slug === category.slug)}
            context={`all-${category.slug}`}
            showCategory={false}
          />
        </section>
      ))}
    </div>
  );
}
