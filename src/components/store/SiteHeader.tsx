import Link from "next/link";

import { site } from "@/content/site";

import { CartLink, CategoryNav } from "./HeaderParts";

export function SiteHeader({ categories }: { categories: { slug: string; name: string }[] }) {
  return (
    <header className="s-header">
      <div className="s-wrap s-header-bar">
        <Link href="/" className="s-wordmark" aria-label={`${site.name} home`}>
          <strong>{site.name}</strong>
          <span>Construction materials</span>
        </Link>

        <form action="/products" role="search" className="s-search">
          <label htmlFor="site-search" className="s-visually-hidden">
            Search products
          </label>
          <input id="site-search" name="q" type="search" placeholder="Search membranes, primer, 4 mm…" />
          <button type="submit" className="s-btn">
            Search
          </button>
        </form>

        <div className="s-header-actions">
          <CartLink />
        </div>
      </div>
      <CategoryNav categories={categories} />
    </header>
  );
}
