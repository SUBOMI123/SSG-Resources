# Review before calling storefront work done

Screenshot at 390, 768 and 1440 wide after scrolling the page once (reveals only fire in view). Playwright is preinstalled. Answer each item with a selector, a value or "n/a".

## 1. Product rules (P0 if any fail)

- [ ] No price, cart, checkout or stock count anywhere public (`grep -rniE "naira|₦|add to (order|cart)" "src/app/(store)" src/components/store`).
- [ ] Every CTA leads to `/quote`, a prefilled quote, or WhatsApp.
- [ ] No claim the content files don't state; empty facts render nothing.
- [ ] Every image in `public/images` is listed in its README with a source.

## 2. Craft

- [ ] Animations come from the motion wrappers; no `@keyframes` in `store.css`, no hand-drawn SVG illustrations.
- [ ] Signal-coloured text only on dark grounds; one signal button per view; no colour literals outside the token blocks.
- [ ] No hex literals outside the token block.
- [ ] Reduced motion: hero, reveals, parallax, ticker and smooth scroll all stand still.

## 3. SEO

- [ ] Product page HTML has its name and `application/ld+json` Product (no Offer).
- [ ] `/sitemap.xml` and `/robots.txt` load; unique title, description and canonical per page.

## 4. Accessibility

- [ ] Body text 4.5:1, large text and focus 3:1; visible focus on everything.
- [ ] Touch targets ≥ 44px; mobile menu has `aria-expanded` and is keyboard reachable.
- [ ] Carousels have labels and working buttons; decorative photos have `alt=""`.

## 5. Layout and states

- [ ] No horizontal scroll at 390px.
- [ ] Display headlines don't clip at 390px.
- [ ] Quote form: errors, success note, no-WhatsApp fallback.
- [ ] No console errors.

P0 product-rule violation or broken quote path. P1 major usability, SEO or WCAG AA failure. Fix P0 and P1 before shipping.
