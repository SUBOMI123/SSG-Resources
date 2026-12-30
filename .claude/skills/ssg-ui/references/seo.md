# SEO

Buyers search for the material and often a place: "waterproofing membrane supplier Lagos", "torch on felt 4mm wholesale", "bitumen primer Abuja", "roofing felt distributor Nigeria". Build for that, and for B2B terms: wholesale, supplier, distributor, trade price.

## Rules

- **Server-rendered pages.** Catalogue, category, product and solution pages are server components.
- **One `h1` per page** matching search intent.
- **Titles:** `{Page} | SSG Global Resources` (template in the root layout), under 60 characters. Product and category titles are just the name; "wholesale" goes in the home title and meta descriptions, not on the page. Descriptions 140–160 characters.
- **Canonical URLs** on every indexable page, from `NEXT_PUBLIC_SITE_URL`. Search results are `noindex, follow`.
- **Not indexed:** `/documents/*`, `/admin/*`, `/api/*`.
- **Sitemap:** home, catalogue, categories with products, products, solutions, trade, quote, delivery, contact.
- **Structured data** (`components/store/JsonLd.tsx`):
  - `Organization` (or `WholesaleStore` when `site.ts` has an address) on the home page.
  - `ItemPage` on product pages, not `Product`. Google flags `Product` without a price, review or rating as invalid in Search Console, and SSG publishes no prices. Never add a price, rating or review that isn't real.
  - `BreadcrumbList` on inner pages.
- **Open Graph:** `(store)/opengraph-image.tsx` (photo + headline) and `/og/products/[slug]` (name, range, summary). These are the WhatsApp link previews.
- **Speed:** self-hosted font, `next/image` with `sizes` everywhere, no third-party scripts.

## Content gaps that limit ranking

Address and service area, real product specs (roll size, coverage, carrier, standards from the manufacturer datasheets), photos of SSG's own stock and deliveries, and a Google Business Profile.
