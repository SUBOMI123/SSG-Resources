# Review before calling storefront work done

Screenshot at 390, 768 and 1440 wide (Playwright is preinstalled: `require('playwright')`, `deviceScaleFactor: 1` for your own checks). Answer each item with a selector, a computed value or "n/a", never "looks fine".

## 1. Product rules (P0 if any fail)

- [ ] No exact stock count or reserved count anywhere public (`grep -rn "available}" "src/app/(store)" src/components/store` shows only status logic).
- [ ] Every price comes from the database and shows its unit.
- [ ] No claim on the page that `site.ts` doesn't state. Empty business fields render nothing.
- [ ] Order tracking masks the phone and shows only the first name.
- [ ] No link to `/admin` in public pages.

## 2. Tokens and generated-design tells

- [ ] No hex literals outside the token block (`grep -nE "#[0-9a-fA-F]{3,8}" -r "src/app/(store)" src/components/store` hits only `store.css` tokens and the OG image).
- [ ] Blue only on interactive elements; green only on stock status.
- [ ] No uppercase eyebrows, middle-dot strings, arrows in button text, or numbered markers outside the ordering steps.
- [ ] One solid blue button per view.

## 3. SEO

- [ ] `view-source` of a product page contains its name, price and `application/ld+json` with an `Offer`.
- [ ] `/sitemap.xml` and `/robots.txt` load; checkout and order pages carry `noindex`.
- [ ] Each page has a unique `<title>` and meta description, and a canonical link.

## 4. Accessibility

- [ ] Body text 4.5:1, large text and focus rings 3:1.
- [ ] Visible focus on every interactive element; keyboard order matches visual order; the cart drawer closes on Escape and returns focus.
- [ ] Touch targets at least 44px.
- [ ] Drawings have a text alternative; decorative SVG is `aria-hidden`.
- [ ] One `h1`, headings in order, `header`/`nav`/`main`/`footer` landmarks.
- [ ] Reduced motion: the section drawing appears assembled.

## 5. Layout and states

- [ ] No horizontal scroll at 390px (`document.documentElement.scrollWidth === innerWidth`).
- [ ] Long product names wrap; prices never wrap mid-number.
- [ ] Empty cart, no search results, out-of-stock product, checkout error and API failure all have a state that says what to do next.
- [ ] Content visible without JS (except the cart count and cart page).

## Severity

P0 broken order path or a product-rule violation. P1 major usability, SEO or WCAG AA failure. P2 minor. P3 polish. Fix P0 and P1 before shipping.
