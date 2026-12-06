# Storefront

Applies to everything under `src/app/(store)`. Content comes from the database (names, prices, stock), `src/content/catalog.ts` (categories, display names, specs, uses, drawings, photos) and `src/content/site.ts` (business facts).

## Information architecture

Built to grow from a handful of waterproofing products to a full construction-materials range without redesigning:

- `/` home
- `/products` the whole catalogue, with search (`?q=`)
- `/categories/[slug]` one page per category. Categories with no active products are hidden everywhere and 404.
- `/products/[slug]` product page
- `/cart`, `/checkout`, `/checkout/success`, `/orders/[reference]` the order path (not indexed)
- `/delivery` delivery and payment, `/contact` contact

Add a category by adding it to `CATEGORIES` in `src/content/catalog.ts` and pointing products at it. Navigation, sitemap and the home page pick it up.

## Shared chrome

- **Header:** the wordmark, search (always visible from tablet up, one tap on phones), the category links, the cart with its count. Sticky; gains a bottom border once scrolled. No admin link.
- **Footer:** business facts from `site.ts` (only the ones that are filled in), category links, delivery and contact links.

## Home page, in order

1. **Hero:** headline and one-sentence lede on the left, the roof section drawing on the right (below on phones). One solid button (Shop waterproofing) and the WhatsApp quote link. The drawing's layers link to their category pages, and each layer label shows its price "from ₦".
2. **Categories:** a ruled list, not cards. Each row: category name, what it's for in one line, number of products, starting price.
3. **In stock now:** the product shelf. Product drawing, name, short spec, price per unit, stock status, Add to order.
4. **How ordering works:** three steps. A real sequence, so numbering is allowed.
5. **Bulk and site orders:** the bitumen band. Contractors buying for a whole roof get a WhatsApp quote with their measurements.
6. **Delivery and payment facts:** only what `site.ts` actually states.

## Product page

Drawing or photo left, details right. Name (h1), what it is in a sentence, price per unit large, stock status, quantity stepper, **Add to order** (solid) and **Order on WhatsApp now** (outline). Then the spec table (only filled specs), "Used for", and other products in the same category. Breadcrumbs above the title.

## Order path

- Cart holds several products (React context in `components/store/cart.tsx`, saved in `localStorage`). Prices shown in the cart are refreshed from `/api/catalog` and the server recomputes totals at checkout.
- Checkout asks for name, phone, delivery address, optional email, optional notes. Labels above fields, inline errors, the 52px button says "Save order and open WhatsApp".
- Success page: the WhatsApp button is the whole screen's focus. Explain that the order is held but not confirmed until the message is sent.
- Order tracking shows status, items and totals. It masks personal details (first name, last four digits of the phone) because the link gets forwarded.

## Imagery

- Product drawings from `ProductDrawing.tsx`: a roll seen end-on with the wound layers drawn to the product's thickness; a cap roll with granule stipple; a primer tin. They're consistent, honest and fast.
- Real photos replace a drawing per product when `image` is set. Self-host in `public/products/`, 4:3, at least 1200px wide, WebP, with `width` and `height`.

## Motion

The section drawing assembles once, bottom layer first. Nothing else moves unless the person did something.
