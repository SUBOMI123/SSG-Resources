# SEO

The storefront must be found by people searching for the material, often with a place: "waterproofing membrane price in Lagos", "torch on felt 4mm price", "bitumen primer Abuja". Build for that.

## Rules

- **Server-rendered pages.** Catalogue, category and product pages are server components; prices and names are in the HTML.
- **One `h1` per page**, matching the search intent: the product name on product pages, the category name on category pages.
- **Titles:** `{Page} | SSG Resources`, under 60 characters. Product titles add the thickness or unit when it isn't already in the name. Descriptions: 140–160 characters, include the price and stock status for products.
- **Canonical URLs** on every indexable page (`alternates.canonical`), built from `NEXT_PUBLIC_SITE_URL`. Search results (`/products?q=`) are `noindex, follow`.
- **Not indexed:** `/cart`, `/checkout*`, `/orders/*`, `/documents/*`, `/admin/*`, `/api/*` (in `robots.ts` and with `robots: { index: false }`).
- **Sitemap:** `src/app/sitemap.ts` lists home, catalogue, delivery, contact, every category with products, and every active product with `lastModified` from `updated_at`.
- **Structured data** (JSON-LD via `components/store/JsonLd.tsx`):
  - `Organization` (and `LocalBusiness`/`Store` only when `site.ts` has a real address) on the home page.
  - `Product` with `Offer` (`priceCurrency: "NGN"`, `price`, `availability` InStock/OutOfStock, `url`) on product pages. No `aggregateRating` or `review` unless real reviews exist.
  - `BreadcrumbList` on product and category pages.
- **Open Graph:** `opengraph-image.tsx` renders the wordmark and, on product pages, the name, price and drawing. These are what show in WhatsApp link previews, so they matter more here than usual.
- **Local search:** the service area and address live in `site.ts`. Category intros mention the cities SSG actually delivers to, and nothing else.
- **Speed:** self-hosted font, no third-party scripts, no hotlinked images, drawings as inline SVG. Images get `width`, `height` and `sizes`.

## Content gaps that limit ranking

Ranking needs real content the business must supply: product specs (roll size, coverage per roll, reinforcement type), real photos, address and service area, and a Google Business Profile. Keep `src/content/catalog.ts` honest; an empty spec field is better than a wrong one.
