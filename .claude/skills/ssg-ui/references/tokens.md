# Tokens

Plain CSS custom properties in `src/app/(store)/store.css`, declared once on `.store`. Components use the variables; a hex literal anywhere else is a bug (the OG image palette in `src/lib/og/fonts.ts` mirrors them because CSS variables don't exist there).

## Colour: trade yard

| Token | Value | Role |
|---|---|---|
| `--ink` / `--ink-2` / `--ink-3` | `#0F0E0C` / `#171512` / `#221F1B` | Dark bands, header, footer, cards on dark |
| `--ink-line` / `--ink-line-strong` | paper at 14% / 32% | Hairlines and control borders on dark |
| `--ink-muted` | `#A39D90` | Secondary text on dark (7:1 on ink) |
| `--paper` / `--paper-2` | `#F3F0E9` / `#E8E3D8` | Light bands, form inputs |
| `--paper-line` / `--paper-line-strong` | ink at 14% / 40% | Hairlines and control borders on paper |
| `--paper-muted` | `#5C564B` | Secondary text on paper (6.4:1) |
| `--signal` / `--signal-press` | `#FFC21A` / `#E6A800` | Primary buttons, accents on dark, top bar, ticker |
| `--signal-deep` | `#8A5D00` | Accent text and eyebrows on paper (5.3:1) |
| `--ok` / `--alert` | `#3F8F4A` / `#C0392B` | "In stock" / form errors only |

Rules:
- Yellow text only on dark. On paper, accents use `--signal-deep`.
- Ink text on yellow (12:1). Never white on yellow.
- Product photos sit on white (`#fff`) panels so cut-out manufacturer shots don't float on paper.
- Focus ring: 3px `--signal`, 3px offset.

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
