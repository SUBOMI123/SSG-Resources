---
name: ssg-ui
description: SSG Resources' design system and storefront rules for anything visual or customer-facing in this repo. Use whenever you build, restyle, review or write copy for the public storefront (src/app/(store): home, catalogue, categories, product pages, cart, checkout, order tracking, delivery and contact pages), its SEO (metadata, sitemap, structured data, Open Graph images), the product drawings, or screenshots and critiques of those pages. Covers the "site section" direction (concrete ground, bitumen ink, chalk-line blue actions, granule green for stock), Archivo Variable with its width axis, layout, motion, copy for Nigerian builders and buyers, and the honesty rules for prices, stock and business claims. Use it even for a small tweak to a button or a label. Not for the admin side (src/app/admin, globals.css) or backend work with no UI.
---

# SSG UI

Design direction and craft come from the `frontend-design` skill; this skill holds SSG's tokens and the storefront rules. Read both before storefront work.

SSG Resources sells construction materials in Nigeria, starting with roof and basement waterproofing: membrane rolls in several thicknesses, mineral-finish cap rolls and primer. The buyers are contractors, site engineers and property owners, mostly on a phone, mostly arriving from Google or a WhatsApp link. The site has one job: help them find the right material, see the price and whether it's in stock, and send the order to the team on WhatsApp in as few taps as possible.

The brand is **site section**: the look of a builder's working drawing and the materials themselves. Concrete-grey ground, bitumen-black ink, condensed Archivo like the printing on a roll wrapper, one chalk-line blue for anything you can press, granule green for "in stock". The signature move is the **roof section drawing** on the home page: a to-scale cross-section of a flat roof, each layer linked to the product that makes it. Everything around it stays quiet.

Visual authority, in order: the user's words, this skill, `references/tokens.md`, then the current code.

## 1. Read before you build

| Task | Read now |
|---|---|
| Any CSS or colour decision | `references/tokens.md` |
| A storefront page or section | `references/storefront.md` |
| Any customer-facing words | `references/copy.md` |
| Titles, metadata, sitemap, JSON-LD, OG images, URLs | `references/seo.md` |
| Before calling UI work done | `references/review.md` |

## 2. Named rules (product rules, not taste)

<!-- rule:blue-is-action -->
**Blue means you can press it.** Chalk blue (`--chalk`) is for buttons, links and focus rings only. Never a background band, a heading colour or decoration. One solid blue button per view; everything else is the outline button or a text link.

<!-- rule:green-is-stock -->
**Green means it's in stock.** Granule green (`--granule`) marks availability and nothing else. Low stock is ochre (`--low`), out of stock is plain steel text. Never show exact stock counts or "reserved" numbers to customers: "In stock", "Only a few left" (10 or fewer), "Out of stock".

<!-- rule:no-fake-proof -->
**Only real claims.** No invented years in business, customer counts, ratings, testimonials, brand logos, delivery times or certifications. Business facts come from `src/content/site.ts`; when a field is empty the UI hides it instead of filling a placeholder. Prices and stock come from the database, never hard-coded.

<!-- rule:no-stock-photos -->
**Draw it or photograph it.** Product imagery is either a real photo of SSG's stock (set `image` on the product in `src/content/catalog.ts`) or the product drawing (`components/store/ProductDrawing.tsx`). No stock photography, no hotlinked images, no AI-generated "warehouse" pictures.

<!-- rule:whatsapp-is-the-till -->
**WhatsApp is the till.** Every path ends in a saved order and a prefilled WhatsApp message. The WhatsApp action is always one tap away on product, cart and order pages. Say plainly what happens next: the team confirms payment and delivery on WhatsApp.

<!-- rule:admin-is-separate -->
**Keep the storefront out of admin.** Storefront styles live in `src/app/(store)/store.css` under the `.store` root and are loaded only by the store layout. Never edit `src/app/globals.css` for storefront work, and never import store components into admin.

## 3. Type

- **Archivo Variable** only, self-hosted via `@fontsource-variable/archivo/wdth.css` (width axis 62–125%, weight 100–900).
- Width carries the hierarchy. Display and headings: condensed (`font-stretch: 68%`), weight 700–760, tight leading. Body and UI: normal width, 400; labels and buttons 560.
- Prices and quantities: `font-variant-numeric: tabular-nums`, condensed, so columns line up.
- Headings `text-wrap: balance`, paragraphs `text-wrap: pretty`, prose under 66ch.
- No monospace anywhere. SKUs are shown in the body face, small, if at all.

## 4. Before you build

Write down, then build:
1. The one job of the page or section, in one sentence.
2. Where the boldness goes. On the home page it's the section drawing; on product pages it's the product drawing and the price. Nothing else competes.
3. Every state: default, hover, focus-visible, active, disabled, loading, empty, error, out of stock.
4. Real content: SSG's products and prices from the database, Naira, Nigerian addresses and phone formats (0803 123 4567). No lorem ipsum.

Use tokens only. A hex literal outside the `:root`/`.store` token block is a bug.

## 5. Never ship

<!-- rule:never-ship -->
- Tracked uppercase eyebrows or kickers above headings
- Middle-dot metadata strings; numbered markers on things that aren't a real sequence (ordering steps are a sequence; categories are not)
- One accent word in a headline in a different colour, weight or italic
- Gradient text, glows, glassmorphism, decorative gradients, blobs
- A grid of identical rounded cards as the page's backbone; nested cards
- Hi-vis yellow and black, hazard stripes, stencil fonts, hard-hat icons: the construction-site cliché
- Cream backgrounds with a serif and terracotta (the old site)
- Arrows appended to button or link text; "Submit"; buzzwords (see `references/copy.md`)
- Fade-and-slide-up on every section; anything that animates on its own except the one hero moment
- Exact stock numbers, reserved counts, internal SKUs as headings, or the admin link in public navigation

## 6. Finish

Run `references/review.md` on screenshots at 390, 768 and 1440 wide before calling the work done. Answer each check with a selector or a computed value, not "looks fine".
