# Tokens

Plain CSS custom properties in `src/app/(store)/store.css`, declared once on `.store`. Components use the variables; a hex literal anywhere else is a bug.

## Colour: site section

| Token | Value | Role |
|---|---|---|
| `--concrete` | `#E2E1DC` | Page ground |
| `--slab` | `#F6F6F3` | Raised surfaces: product panels, forms, header |
| `--bitumen` | `#201E1B` | Text, the dark band, the drawing's membrane layers |
| `--steel` | `#55565A` | Secondary text (5.6:1 on concrete, 6.8:1 on slab) |
| `--line` / `--line-strong` | `#C4C2BA` / `#8E8C85` | Hairlines / input borders (3.1:1 on slab, meets the 3:1 for controls) and drawing dimension lines |
| `--chalk` / `--chalk-press` | `#1F4FC4` / `#173D99` | Buttons, links, focus. White text on chalk is 7.1:1 |
| `--granule` | `#2F6331` | In stock (6.6:1 on slab) |
| `--low` | `#8A4B00` | Only a few left |
| `--alert` | `#A3221B` | Form errors only |
| `--on-dark` / `--on-dark-2` | `#F6F6F3` / `#B9B7B0` | Text on the bitumen band |

Why these: the old site was cream, serif and terracotta, which is the most common generated look. Construction sites default to hi-vis yellow and black, which every competitor's flyer already uses. This palette comes from the materials themselves: concrete slab, bitumen membrane, the mineral granules on a cap sheet, the blue of a builder's chalk line.

Rules:
- Blue is only for things you can press. Green is only for stock.
- No gradients, no glows. The only texture is the granule stipple in the drawings.
- Focus ring: 2px `--chalk`, 2px offset, on every interactive element.

## Type

```css
--font: "Archivo Variable", "Archivo", "Arial Narrow", system-ui, sans-serif;
```

Scale (classical, 16px base; display steps are condensed, `font-stretch: 68%`):

| Token | Size | Line height | Weight | Width | Use |
|---|---|---|---|---|---|
| `--t-small` | 14px | 1.45 | 450 | 100% | Notes, captions, footer |
| `--t-body` | 17px | 1.55 | 400 | 100% | Body, inputs, buttons |
| `--t-lead` | clamp(18px, 1.6vw, 21px) | 1.5 | 400 | 100% | Page ledes |
| `--t-h3` | clamp(21px, 2vw, 24px) | 1.15 | 700 | 80% | Product names in lists, sub-sections |
| `--t-h2` | clamp(30px, 4vw, 48px) | 1.0 | 720 | 68% | Section headings |
| `--t-h1` | clamp(40px, 6.5vw, 76px) | 0.95 | 740 | 64% | Page titles |
| `--t-price` | clamp(28px, 3.2vw, 40px) | 1 | 680 | 72% | The price on product pages |

## Space, shape, elevation

- 4px base; use multiples. Section padding `clamp(48px, 8vw, 104px)` top and bottom.
- Containers: page `76rem`, prose `40rem`, with `clamp(16px, 4vw, 40px)` side gutters.
- Radius: `--r-control` 4px (buttons, inputs, chips), `--r-panel` 8px (panels, drawings). Nothing pill-shaped except the cart count badge. Construction is square; the slight radius keeps it from reading as a newspaper.
- Elevation: borders, not shadows. The only shadow is on the cart drawer and the sticky header once scrolled.
- Control heights: 44px default, 52px for the main buy and WhatsApp buttons.

## Motion

```css
--ease-out: cubic-bezier(0.25, 1, 0.5, 1);
```
Durations: 120ms press, 160ms hover and colour, 240ms the cart drawer. The only unprompted motion is the section drawing's layers stacking once on first load (≤900ms total, skipped under `prefers-reduced-motion`). Adding to the cart animates the cart count, because it answers the person's action.
