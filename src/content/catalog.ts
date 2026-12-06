/**
 * Storefront content for products: categories, buyer-facing names, specs and drawings.
 *
 * Prices, stock and whether a product is on sale come from the database (admin).
 * This file adds what the database doesn't hold yet. Products in the database that
 * aren't listed here still show, under "More materials", with their database name.
 *
 * Only write specs you can stand behind. An empty spec list is better than a wrong one.
 */

export type DrawingKind = "membrane" | "mineral" | "tin" | "generic";

/** Which layer of the roof section drawing a category supplies. */
export type RoofLayer = "cap" | "membrane" | "primer";

export interface Category {
  slug: string;
  name: string;
  /** One line: what it's for. Shown in lists. */
  short: string;
  /** A short paragraph for the category page and its meta description. */
  intro: string;
  roofLayer?: RoofLayer;
}

export interface ProductContent {
  /** The name buyers see. Falls back to the database name. */
  displayName: string;
  category: string;
  drawing: DrawingKind;
  /** Shown on the drawing's wrapper band, e.g. "3 mm". */
  thicknessMm?: number;
  /** Unit the price is for, e.g. "roll". Leave out if unsure; the site then says "each". */
  unit?: string;
  /** One sentence, plain: what it is. */
  summary: string;
  specs: { label: string; value: string }[];
  /** A real photo in /public/products, 4:3, at least 1200px wide. Replaces the drawing. */
  image?: { src: string; width: number; height: number; alt: string };
}

export const CATEGORIES: Category[] = [
  {
    slug: "waterproofing-membranes",
    name: "Waterproofing membranes",
    short: "Rolls laid over primer to keep water out of roofs, balconies and basements.",
    intro:
      "Membrane rolls in 2, 3 and 4 mm. Thicker rolls take more foot traffic and last longer on exposed roofs. Lay them over primed concrete, overlapping each joint.",
    roofLayer: "membrane",
  },
  {
    slug: "mineral-finish-rolls",
    name: "Mineral-finish rolls",
    short: "The top layer on an exposed roof. The granules take the sun.",
    intro:
      "Rolls with a mineral granule surface, used as the final layer on roofs left open to the weather. The granules shield the bitumen underneath from sunlight.",
    roofLayer: "cap",
  },
  {
    slug: "primers",
    name: "Primers",
    short: "Brushed onto clean concrete first so the membrane bonds.",
    intro:
      "Primer goes on clean, dry concrete before any roll is laid. It seals the dust and gives the membrane something to grip.",
    roofLayer: "primer",
  },
  {
    slug: "more-materials",
    name: "More materials",
    short: "Other building materials in stock.",
    intro: "Other construction materials we have in stock. Ask on WhatsApp if you need something you don't see.",
  },
];

export const FALLBACK_CATEGORY = "more-materials";

/** Keyed by product SKU in the database. */
export const PRODUCT_CONTENT: Record<string, ProductContent> = {
  "2MM_P": {
    displayName: "Waterproofing membrane P, 2 mm",
    category: "waterproofing-membranes",
    drawing: "membrane",
    thicknessMm: 2,
    unit: "roll",
    summary: "A 2 mm membrane roll for light-duty waterproofing and as a base layer under a cap roll.",
    specs: [{ label: "Thickness", value: "2 mm" }],
  },
  "3MM_P": {
    displayName: "Waterproofing membrane P, 3 mm",
    category: "waterproofing-membranes",
    drawing: "membrane",
    thicknessMm: 3,
    unit: "roll",
    summary: "A 3 mm membrane roll, the everyday choice for flat roofs and balconies.",
    specs: [{ label: "Thickness", value: "3 mm" }],
  },
  "4MM_P": {
    displayName: "Waterproofing membrane P, 4 mm",
    category: "waterproofing-membranes",
    drawing: "membrane",
    thicknessMm: 4,
    unit: "roll",
    summary: "A 4 mm membrane roll for roofs that get foot traffic and for basements.",
    specs: [{ label: "Thickness", value: "4 mm" }],
  },
  "2MM_F": {
    displayName: "Waterproofing membrane F, 2 mm",
    category: "waterproofing-membranes",
    drawing: "membrane",
    thicknessMm: 2,
    unit: "roll",
    summary: "A 2 mm film-faced membrane roll.",
    specs: [{ label: "Thickness", value: "2 mm" }],
  },
  "3M_MINERAL": {
    displayName: "Mineral-finish roll",
    category: "mineral-finish-rolls",
    drawing: "mineral",
    unit: "roll",
    summary: "A cap roll with a granule surface, laid last on roofs open to the sun.",
    specs: [],
  },
  PRIMER: {
    displayName: "Waterproofing primer",
    category: "primers",
    drawing: "tin",
    summary: "Primer for concrete, brushed on before the membrane goes down.",
    specs: [],
  },
};

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

/** The buyer-facing name for a product SKU, for orders that stored the database name. */
export function displayNameForSku(sku: string, fallback: string): string {
  return PRODUCT_CONTENT[sku]?.displayName ?? fallback;
}
