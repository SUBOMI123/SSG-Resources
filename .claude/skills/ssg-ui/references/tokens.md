# Tokens

Plain CSS custom properties in `src/app/(store)/store.css`, declared once on `.store`. Components use the variables; a hex literal anywhere else is a bug (the OG image palette in `src/lib/og/fonts.ts` mirrors them because CSS variables don't exist there).

## Colour

Three palettes share one set of token names. Navy is the default on `.store`; the others apply with `data-theme="copper"` or `data-theme="mineral"`. `ThemePicker` switches them on previews (hidden in production). Once the business chooses, make that palette the default and delete the others and the picker.

| Token | Navy & sky | Charcoal & copper | Forest & sand | Role |
|---|---|---|---|---|
| `--ink` | `#0B1B2D` | `#161311` | `#0F1D17` | Dark bands, header, footer, text on paper |
| `--ink-2` / `--ink-3` | `#102338` / `#182F49` | `#1E1A17` / `#2A2420` | `#15271F` / `#1E3329` | Cards on dark |
| `--ink-muted` | `#9AACC0` | `#A99C90` | `#9DB0A5` | Secondary text on dark |
| `--paper` / `--paper-2` | `#F1F3F5` / `#E1E6EC` | `#F4F0EA` / `#E9E1D6` | `#F1F0EA` / `#E2E3D9` | Light bands, inputs |
| `--paper-muted` | `#4C5868` | `#5E5247` | `#4E5A52` | Secondary text on paper |
| `--signal` | `#4FB3F6` | `#E0773C` | `#D8B46A` | Primary buttons, accents on dark, top bar, ticker |
| `--signal-deep` | `#0F5FA8` | `#A44B16` | `#7A5A16` | Accent text and eyebrows on paper |

Lines are derived: `--ink-line(-strong)` is paper at 14% / 32%, `--paper-line(-strong)` is ink at 14% / 40%, through the `--ink-rgb`, `--paper-rgb` and `--signal-rgb` triplets. Write translucent colours as `rgb(var(--ink-rgb) / 0.6)`, never as literal rgba.

Rules:
- Signal-coloured text only on dark. On paper, accents use `--signal-deep`.
- Ink text on signal buttons (every palette's signal is light enough).
- Product photos sit on white panels.
- `--ok` `#3F8F4A` for "In stock", `--alert` `#C0392B` for form errors.
- Focus ring: 3px `--signal`, 3px offset.
- `src/lib/og/fonts.ts` mirrors the default palette for share images.

## Type

`--font: "Archivo Variable", "Archivo", "Helvetica Neue", Arial, sans-serif;`

| Class | Size | Width | Weight | Use |
|---|---|---|---|---|
| `.s-display-xl` | clamp(34px, 8.4vw, 132px) | 118 (104 < 600px) | 850 | Hero and page titles |
| `.s-display-lg` | clamp(38px, 5.4vw, 84px) | 118 | 850 | Section headlines |
| `.s-display-md` | clamp(30px, 3.4vw, 52px) | 118 | 850 | Sub-sections, category heads |
| `.s-h3` | 22px | 108 | 750 | Card and panel headings |
| body | 17px / 1.55 | 100 | 400 | Text |
| `.s-eyebrow` | 13px, 0.22em | 100 | 700 | Section labels |

## Space and shape

- Container `--wrap` 1360px plus `--gutter` clamp(20px, 4vw, 56px).
- Sections `--section` clamp(80px, 11vw, 160px) top and bottom.
- Radius 4px on controls only. Cards and panels are square.
- Elevation by borders. Shadow only on hovered product cards, the feature roll photo and the floating WhatsApp button.

## Motion

`--ease: cubic-bezier(0.22, 1, 0.36, 1)`. Library components in `src/components/store/motion/`:

| Component | Library | Use |
|---|---|---|
| `SmoothScroll` | lenis | Wraps the store layout |
| `Reveal`, `RevealGroup`/`RevealItem` | motion | Fade-up on enter, staggered lists, once |
| `ParallaxImage` | motion | Photos that drift on scroll inside a clipped frame |
| `HomeHero` | motion | Masked line-by-line headline, parallax background |
| `Carousel` | embla-carousel-react (+ autoplay) | Product and solution sliders with progress bar |
| `Ticker` | react-fast-marquee | The applications strip |
| `StatNumber` | @number-flow/react | Proof figures from `site.stats` |

CSS transitions only for hover/focus (colour, underline scale, image zoom on hover).
