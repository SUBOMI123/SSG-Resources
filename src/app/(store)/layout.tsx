import "./store.css";

import { FloatingWhatsApp } from "@/components/store/FloatingWhatsApp";
import { SiteFooter } from "@/components/store/SiteFooter";
import { SiteHeader } from "@/components/store/SiteHeader";
import { SmoothScroll } from "@/components/store/motion/SmoothScroll";
import { ThemePicker } from "@/components/store/ThemePicker";
import { buildWhatsAppLink, getWhatsAppDisplayNumber, site } from "@/content/site";
import { listCategorySummaries } from "@/lib/storefront";

// Navigation lists live categories, so every store page reads the database per request.
export const dynamic = "force-dynamic";

export default async function StoreLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const categories = (await listCategorySummaries()).map(({ slug, name }) => ({ slug, name }));
  const whatsapp = buildWhatsAppLink(`Hello ${site.name}, I'd like a trade quote for `);

  return (
    <SmoothScroll>
      <div className="store">
        <a href="#main" className="s-skip">
          Skip to content
        </a>
        <SiteHeader categories={categories} whatsappNumber={getWhatsAppDisplayNumber()} />
        <main id="main" className="s-main">
          {children}
        </main>
        <SiteFooter categories={categories} />
        <FloatingWhatsApp href={whatsapp} />
        <ThemePicker />
      </div>
    </SmoothScroll>
  );
}
