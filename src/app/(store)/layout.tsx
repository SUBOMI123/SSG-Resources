import "./store.css";

import { CartProvider } from "@/components/store/cart";
import { SiteFooter } from "@/components/store/SiteFooter";
import { SiteHeader } from "@/components/store/SiteHeader";
import { listCategorySummaries } from "@/lib/storefront";

// Navigation lists live categories, so every store page reads the database per request.
export const dynamic = "force-dynamic";

export default async function StoreLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const categories = (await listCategorySummaries()).map(({ slug, name }) => ({ slug, name }));

  return (
    <CartProvider>
      <div className="store">
        <a href="#main" className="s-skip">
          Skip to content
        </a>
        <SiteHeader categories={categories} />
        <main id="main" className="s-main">
          {children}
        </main>
        <SiteFooter categories={categories} />
      </div>
    </CartProvider>
  );
}
