# Storefront

Applies to everything under `src/app/(store)`. The storefront never touches the database: it must load even when the admin side's database is down. Content: `src/content/catalog.ts` (the product list itself, slugs, categories, names, summaries, uses, specs, photos), `src/content/marketing.ts` (solutions, audiences, order steps, expansion lines) and `src/content/site.ts` (business facts, suppliers, stats, minimum order).

## Information architecture

- `/` home
- `/products` catalogue with search (`?q=`) and range tabs
- `/categories/[slug]` one page per range with products
- `/products/[slug]` product page
- `/solutions` build-ups (exposed roofs, basements, wet areas, terraces), anchors per solution
- `/trade` trade accounts for contractors, developers, stores, institutions
- `/quote` the trade quote request (`?product=` and `?interest=` prefill)
- `/delivery`, `/contact`
- Old `/cart`, `/checkout*` redirect to `/quote`; `/orders/*` to `/contact` (in `next.config.ts`).

## Chrome

- **Top bar:** signal colour, "Wholesale only" tag, one-line positioning, phone.
- **Header:** sticky ink bar, wordmark, five nav links with signal underline on hover/active, "Request a quote" button. Below 1080px: menu button opening a full-screen menu (Motion clip-path reveal, staggered links, product ranges).
- **Footer:** big "Pricing a job?" CTA, brand facts (only filled ones), product and trade links, manufacturer-rights line.
- **Floating WhatsApp** button bottom-right, hidden when no number is set.

## Home page, in order

1. **Hero:** full-bleed site photo with parallax and shade; eyebrow; three-line masked headline (one accent line); lede; "Request a trade quote" + "Browse the catalogue"; base strip with suppliers and range facts.
2. **Ticker:** applications on the signal colour.
3. **The range:** ruled list of categories; hover inverts the row and peeks the category photo.
4. **Feature:** the most-ordered line with spec chips (used for, thicknesses, supplied as) and the roll photo.
5. **Catalogue carousel:** product cards.
6. **Stats:** only if `site.stats` has entries.
7. **Solutions carousel:** autoplaying photo cards.
8. **Who we supply:** parallax photo and audience list, "Open a trade account".
9. **How trade orders work:** three steps over a parallax logistics photo.
10. **What should we stock next?:** expansion lines, each linking to `/quote?interest=`.

## Product page

Dark hero: product photo on white (contain), eyebrow, display name, summary, key facts grid (specs, supplied, availability), "Used for" chips, "Request trade price" + "Ask on WhatsApp". Then range intro and matching solution build-ups, then an "Order it with" carousel.

## Quote form

Client component `QuoteForm`: quantity steppers for every product, toggle chips for expansion interests, contact fields, validation (name, 10-digit phone, location, at least one line or a note). Submits by opening WhatsApp with the request written out; falls back to `mailto:` when only `site.email` is set; shows phone instructions when neither exists. It saves nothing.

## Imagery

- Product photos in `public/images/products/` (manufacturer, permission needed) and category/solution photos in `public/images/solutions/` and `public/images/site/`.
- Record every file in `public/images/README.md`.
- Products without a photo show the range name set large on ink, never an illustration.
