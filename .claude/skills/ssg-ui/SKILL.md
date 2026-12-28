---
name: ssg-ui
description: SSG Global Resources' design system and storefront rules for anything visual or customer-facing in this repo. Use whenever you build, restyle, review or write copy for the public storefront (src/app/(store): home, catalogue, categories, product pages, solutions, trade accounts, quote form, delivery and contact pages), its SEO (metadata, sitemap, structured data, Open Graph images), its imagery, or screenshots and critiques of those pages. Covers the "trade yard" direction (dark and paper grounds, one signal accent colour, wide uppercase Archivo), the motion libraries (Motion, Lenis, Embla, react-fast-marquee, NumberFlow, Lucide), wholesale copy for Nigerian contractors, developers and stores, and the honesty rules for supplier, stock and business claims. Use it even for a small tweak to a button or a label. Not for the admin side (src/app/admin, globals.css) or backend work with no UI.
---

# SSG UI

Design craft comes from the `frontend-design` skill; this skill holds SSG's direction, tokens and storefront rules. Read both before storefront work.

SSG Global Resources (SSG Global Resources Limited, ssgglobalng.com) is a **wholesale** supplier of construction materials in Nigeria, starting with bitumen waterproofing: torch-on membrane rolls (2, 3, 4 mm), mineral-finish cap rolls and primer, bought from Egyptian manufacturers (Insutech, and a second maker recorded in `src/content/site.ts`). Buyers are contractors and applicators, developers, building-material stores and institutions. They buy by the pallet, not the roll. **There is no online ordering and no public price**: every path ends in a trade quote request (WhatsApp first, email fallback).

The brand is **trade yard**: the look of a serious building-materials distributor, modelled on how manufacturers like Insutech present themselves (dark industrial grounds, very large uppercase display type, spec chips, systems and solutions, request-a-quote everywhere) but with SSG's own palette: a dark ground, a light paper ground and one **signal** accent. The palette is navy and sky blue (water, dependability), set out in `references/tokens.md`. Real photography carries the mood; type carries the hierarchy.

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

<!-- rule:quote-not-cart -->
**Quote, not cart.** No prices, carts, checkout or "add to order" on the storefront. Every product and section leads to `/quote` (prefill with `?product=<slug>` or `?interest=<expansion-slug>`) or to WhatsApp. No stock levels or counts: availability is "Confirmed with your quote".

<!-- rule:one-signal -->
**One signal colour.** `--signal` marks the primary action, the accent words in a headline, eyebrows and index numbers. On paper backgrounds use `--signal-deep` for text (sky blue is too light for text on paper). One signal button per view. Never hard-code a colour: use the tokens.

<!-- rule:libraries-not-handmade -->
**Animate with the libraries, draw nothing by hand.** Motion comes from `motion/react` (reveals, parallax, menus), `lenis` (smooth scroll), `embla-carousel-react` (sliders), `react-fast-marquee` (ticker) and `@number-flow/react` (counters), through the wrappers in `src/components/store/motion/`. Icons come from `lucide-react`. No hand-drawn SVG illustrations, no hand-written keyframe animations; CSS handles only hover and focus transitions. Every animation respects `prefers-reduced-motion`.

<!-- rule:real-photos -->
**Real photos only, with a source.** Product photos are of the actual product (manufacturer photos with permission, or SSG's own). Atmosphere photos are licensed (Pexels/Unsplash licence) or SSG's own. Every file in `public/images/` is listed in `public/images/README.md` with its source and licence status. No AI-generated images, no hotlinking.

<!-- rule:no-fake-proof -->
**Only real claims.** No invented years in business, project counts, client logos, certifications, delivery times or "authorised distributor" badges. Figures go in `site.stats`, suppliers in `site.suppliers` (set `authorised` only with an agreement), minimum order in `site.minimumOrder`; empty fields hide their UI. Expansion lines are labelled "Coming soon" and collect interest; never imply they're stocked.

<!-- rule:admin-is-separate -->
**Keep the storefront out of admin.** Storefront styles live in `src/app/(store)/store.css` under `.store` and are loaded only by the store layout. Never edit `src/app/globals.css` for storefront work.

## 3. Type

- **Archivo Variable** only, self-hosted via `@fontsource-variable/archivo/wdth.css`.
- Display (`.s-display`): uppercase, width 118 (104 on phones), weight 850, leading 0.92. Sizes `-xl`, `-lg`, `-md`. One accent phrase per headline in the signal colour.
- Eyebrows: 13px, 0.22em tracking, uppercase, with a short rule before.
- Body: width 100, 17px, weight 400. Buttons and labels: uppercase, 0.08–0.2em tracking, weight 700–750.

## 4. Before you build

1. The one job of the page or section, in one sentence.
2. The section rhythm: alternate dark (`.s-section-dark`) and paper (`.s-section-light`) bands; photo bands use `ParallaxImage` with a shade.
3. Every state: hover, focus-visible, disabled, empty, error, no-WhatsApp (buttons hide; quote form falls back to email, then phone).
4. Real content from `src/content/`. No database calls on the storefront. No lorem ipsum.
