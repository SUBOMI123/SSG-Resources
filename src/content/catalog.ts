/**
 * Storefront content for products: categories, buyer-facing names, specs and photos.
 *
 * SSG sells wholesale, so the site shows no prices: buyers request a quote.
 * Whether a product is listed comes from the database (admin). This file adds what
 * the database doesn't hold. Products in the database that aren't listed here still
 * show, under "More materials", with their database name.
 *
 * Only write specs you can stand behind. An empty spec list is better than a wrong one.
 */

export type ProductKind = "membrane" | "mineral" | "primer" | "other";

export interface Category {
  slug: string;
  name: string;
  /** One line: what it's for. Shown in lists. */
  short: string;
  /** A short paragraph for the category page and its meta description. */
  intro: string;
  image?: { src: string; alt: string };
}

export interface ProductContent {
  /** The URL slug, /products/<slug>. Don't change it once live: links and search results use it. */
  slug: string;
  /** The name buyers see. */
  displayName: string;
  category: string;
  kind: ProductKind;
  thicknessMm?: number;
  /** The unit buyers order in, e.g. "roll". Leave out if unsure. */
  unit?: string;
  /** One sentence, plain: what it is. */
  summary: string;
  /** Where it goes. Shown as tags. */
  uses: string[];
  specs: { label: string; value: string }[];
  /** A real photo in /public/images. Leave out rather than use a wrong one. */
  image?: { src: string; alt: string };
}

const MEMBRANE_ROLL = {
  src: "/images/products/membrane-roll.webp",
  alt: "Bitumen waterproofing membrane rolls",
};

export const CATEGORIES: Category[] = [
  {
    slug: "waterproofing-membranes",
    name: "Waterproofing membranes",
    short: "Torch-on bitumen rolls for roofs, basements, balconies and wet areas.",
    intro:
      "Modified-bitumen membrane rolls in 2, 3 and 4 mm, supplied by the pallet. Thicker rolls take more foot traffic and last longer on exposed roofs. They are torched onto primed concrete with overlapped joints.",
    image: MEMBRANE_ROLL,
  },
  {
    slug: "mineral-finish-rolls",
    name: "Mineral-finish rolls",
    short: "The finished top layer on exposed roofs. The granules take the sun.",
    intro:
      "Cap rolls with a mineral granule surface, laid as the final layer on roofs left open to the weather. The granules shield the bitumen underneath from sunlight, so no screed or tiles are needed on top.",
    image: { src: "/images/solutions/exposed-roof.webp", alt: "Flat roof finished with green mineral-surfaced membrane" },
  },
  {
    slug: "primers",
    name: "Primers",
    short: "Bitumen primer brushed onto clean concrete so the membrane bonds.",
    intro:
      "Primer goes on clean, dry concrete before any roll is laid. It seals the dust and gives the membrane something to grip. Order it with your membranes so the crew isn't waiting on site.",
  },
  {
    slug: "coatings",
    name: "Bitumen coatings",
    short: "Bituminous emulsion in 15 and 20 kg pails, a protective coating for waterproofing.",
    intro:
      "INSUCOAT bituminous emulsion from Insutech, a protective coating for waterproofing systems. It comes in two types, water-base (WB) and rubberized water-base (RB), in 15 kg and 20 kg pails.",
    image: { src: "/images/stock/warehouse-insucoat.jpg", alt: "INSUCOAT pails stacked in SSG's warehouse" },
  },
  {
    slug: "more-materials",
    name: "Bonds, thinners and tape",
    short: "Bonds, thinners and tape, supplied in trade quantities.",
    intro: "Ace Bond, Ace Thinner and Bros Tape, supplied alongside the membranes. Add them to the same quote. Ask if you need something you don't see.",
  },
];

export const FALLBACK_CATEGORY = "more-materials";

/**
 * Keyed by the product SKU. "P" and "F" in the SKUs are the reinforcement, as
 * printed on the rolls: POLYESTER and FG (fibreglass).
 *
 * Photos in /images/stock are SSG's own stock. A photo must match the product:
 * don't show a roll labelled FG on a polyester product, or the other way round.
 */
export const PRODUCT_CONTENT: Record<string, ProductContent> = {
  "2MM_P": {
    slug: "2mm-p",
    displayName: "Polyester membrane · 2 mm",
    category: "waterproofing-membranes",
    kind: "membrane",
    thicknessMm: 2,
    unit: "roll",
    summary: "A 2 mm torch-on membrane for light-duty waterproofing and as the base layer under a cap roll.",
    uses: ["Base layer", "Wet areas", "Under screed"],
    specs: [
      { label: "Thickness", value: "2 mm" },
      { label: "Reinforcement", value: "Polyester" },
      { label: "Application", value: "Torch-on" },
      { label: "Brands", value: "Insutech, BituNil" },
    ],
    image: { src: "/images/stock/membrane-2mm-pallet.jpg", alt: "Pallet of 2 mm Insutech membrane rolls" },
  },
  "3MM_P": {
    slug: "3mm-p",
    displayName: "Polyester membrane · 3 mm",
    category: "waterproofing-membranes",
    kind: "membrane",
    thicknessMm: 3,
    unit: "roll",
    summary: "A 3 mm torch-on membrane: the everyday specification for flat roofs, terraces and balconies.",
    uses: ["Flat roofs", "Terraces", "Balconies"],
    specs: [
      { label: "Thickness", value: "3 mm" },
      { label: "Reinforcement", value: "Polyester" },
      { label: "Application", value: "Torch-on" },
      { label: "Brands", value: "Insutech, BituNil" },
    ],
    image: { src: "/images/stock/membrane-3mm-polyester.jpg", alt: "Rows of 3 mm polyester Insutech membrane rolls in stock" },
  },
  "4MM_P": {
    slug: "4mm-p",
    displayName: "Polyester membrane · 4 mm",
    category: "waterproofing-membranes",
    kind: "membrane",
    thicknessMm: 4,
    unit: "roll",
    summary: "A 4 mm torch-on membrane for roofs that take foot traffic, podiums and below-ground work.",
    uses: ["Basements", "Foundations", "Podiums", "Trafficked roofs"],
    specs: [
      { label: "Thickness", value: "4 mm" },
      { label: "Reinforcement", value: "Polyester" },
      { label: "Application", value: "Torch-on" },
      { label: "Brands", value: "Insutech, BituNil" },
    ],
    image: { src: "/images/stock/membrane-4mm.jpg", alt: "4 mm Insutech membrane rolls in stock" },
  },
  "2MM_F": {
    slug: "2mm-f",
    displayName: "Fibreglass membrane · 2 mm",
    category: "waterproofing-membranes",
    kind: "membrane",
    thicknessMm: 2,
    unit: "roll",
    summary: "A 2 mm torch-on membrane, the economical grade for protected roofs and wet areas.",
    uses: ["Wet areas", "Under tiles", "Protected roofs"],
    specs: [
      { label: "Thickness", value: "2 mm" },
      { label: "Reinforcement", value: "Fibreglass (FG)" },
      { label: "Application", value: "Torch-on" },
      { label: "Brands", value: "Insutech, BituNil" },
    ],
    image: { src: "/images/stock/membrane-2mm-fibreglass.jpg", alt: "2 mm fibreglass (FG) Insutech membrane rolls" },
  },
  "3M_MINERAL": {
    slug: "3m-mineral",
    displayName: "Mineral-finish cap roll",
    category: "mineral-finish-rolls",
    kind: "mineral",
    thicknessMm: 3,
    unit: "roll",
    summary: "A cap roll with a granule surface, laid last on roofs left open to the sun.",
    uses: ["Exposed roofs", "Final layer"],
    specs: [
      { label: "Thickness", value: "3 mm" },
      { label: "Surface", value: "Mineral granules" },
      { label: "Application", value: "Torch-on" },
      { label: "Brands", value: "Insutech, BituNil" },
    ],
    image: { src: "/images/solutions/exposed-roof.webp", alt: "Flat roof finished with green mineral-surfaced membrane" },
  },
  PRIMER: {
    slug: "primer",
    displayName: "Bitumen primer",
    category: "primers",
    kind: "primer",
    summary: "Primer for concrete, brushed on before the membrane goes down so it bonds.",
    uses: ["Before every membrane"],
    specs: [{ label: "Brand", value: "Insutech" }],
  },
  "4MM_F": {
    slug: "4mm-f",
    displayName: "Fibreglass membrane · 4 mm",
    category: "waterproofing-membranes",
    kind: "membrane",
    thicknessMm: 4,
    unit: "roll",
    summary: "A 4 mm torch-on membrane with fibreglass reinforcement, for roofs and below-ground work that need the heavier roll.",
    uses: ["Roofs", "Basements", "Foundations"],
    specs: [
      { label: "Thickness", value: "4 mm" },
      { label: "Reinforcement", value: "Fibreglass (FG)" },
      { label: "Application", value: "Torch-on" },
      { label: "Brand", value: "BituNil" },
    ],
    image: { src: "/images/stock/bitunil-4mm.jpg", alt: "Stacked 4 mm BituNil membrane rolls in stock" },
  },
  INSUCOAT: {
    slug: "insucoat",
    displayName: "INSUCOAT bituminous emulsion",
    category: "coatings",
    kind: "other",
    unit: "pail",
    summary: "Insutech's bituminous emulsion, a protective coating for waterproofing systems, in water-base and rubberized types.",
    uses: ["Waterproof coating"],
    specs: [
      { label: "Types", value: "WB (water-base), RB (rubberized water-base)" },
      { label: "Pail sizes", value: "15 kg, 20 kg" },
      { label: "Brand", value: "Insutech" },
    ],
    image: { src: "/images/stock/truck-insucoat.jpg", alt: "INSUCOAT bituminous emulsion pails loaded on a truck" },
  },
  // To confirm with the business: what Ace Bond, Ace Thinner and Bros Tape are for.
  // Until then the entries state only the name and pack size, as in SSG's stock report.
  ACE_BOND: {
    slug: "ace-bond",
    displayName: "Ace Bond",
    category: "more-materials",
    kind: "other",
    summary: "Ace Bond, supplied in 3 kg and 15 kg packs.",
    uses: [],
    specs: [{ label: "Pack sizes", value: "3 kg, 15 kg" }],
  },
  ACE_THINNER: {
    slug: "ace-thinner",
    displayName: "Ace Thinner",
    category: "more-materials",
    kind: "other",
    summary: "Ace Thinner, supplied in 5-litre packs.",
    uses: [],
    specs: [{ label: "Pack size", value: "5 litres" }],
  },
  BROS_TAPE: {
    slug: "bros-tape",
    displayName: "Bros Tape",
    category: "more-materials",
    kind: "other",
    summary: "Bros Tape, supplied in trade quantities.",
    uses: [],
    specs: [],
  },
};

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

/** The buyer-facing name for a product SKU, for records that stored the database name. */
export function displayNameForSku(sku: string, fallback: string): string {
  return PRODUCT_CONTENT[sku]?.displayName ?? fallback;
}
