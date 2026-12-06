/**
 * Marketing content for the storefront: applications, buyer types, how trade
 * ordering works, and the product lines SSG is weighing up next.
 *
 * Keep every line true for SSG today. Anything aspirational sits under
 * EXPANSION, where buyers register interest rather than order.
 */

export interface Solution {
  slug: string;
  name: string;
  /** One or two plain sentences. */
  text: string;
  /** Which products make up the build-up, top to bottom. */
  buildUp: string[];
  image: { src: string; alt: string };
}

export const SOLUTIONS: Solution[] = [
  {
    slug: "exposed-flat-roofs",
    name: "Exposed flat roofs",
    text: "Roofs left open to sun and rain. A mineral-finish cap roll is the finished surface, so no screed or tiles go on top.",
    buildUp: ["Mineral-finish cap roll", "3 mm membrane base layer", "Bitumen primer", "Concrete slab"],
    image: { src: "/images/solutions/exposed-roof.webp", alt: "Flat roof finished with green mineral membrane" },
  },
  {
    slug: "basements-foundations",
    name: "Basements & foundations",
    text: "Below-ground walls and slabs sealed against ground water before backfill, when there's only one chance to get it right.",
    buildUp: ["Protection layer", "4 mm membrane", "Bitumen primer", "Concrete wall or slab"],
    image: { src: "/images/site/foundation-pour.jpg", alt: "Concrete being poured into a foundation trench" },
  },
  {
    slug: "wet-areas",
    name: "Wet areas & bathrooms",
    text: "Bathrooms, kitchens and laundries waterproofed under the tiles so leaks don't reach the floor below.",
    buildUp: ["Tiles and adhesive", "Screed", "2 mm membrane", "Bitumen primer"],
    image: { src: "/images/site/wall-tiling.jpg", alt: "Wall tiling in progress on a building site" },
  },
  {
    slug: "terraces-balconies",
    name: "Terraces & balconies",
    text: "Walk-on roofs, podiums and balconies finished with screed or tiles over a membrane that takes the traffic.",
    buildUp: ["Tiles or screed", "3–4 mm membrane", "Bitumen primer", "Concrete slab"],
    image: { src: "/images/site/scaffold-building.jpg", alt: "Multi-storey building under construction with scaffolding" },
  },
];

export interface Audience {
  name: string;
  text: string;
}

export const AUDIENCES: Audience[] = [
  {
    name: "Contractors & applicators",
    text: "Material for the job, quoted against your bill of quantities and delivered when the crew is ready.",
  },
  {
    name: "Developers & project managers",
    text: "Supply planned across a project's phases, with one contact for every delivery.",
  },
  {
    name: "Building-material stores",
    text: "Trade pricing by the pallet for shops that resell to builders in their area.",
  },
  {
    name: "Institutions & facilities",
    text: "Schools, hospitals, estates and factories maintaining large roofs.",
  },
];

export const ORDER_STEPS = [
  {
    title: "Send your quantities",
    text: "Tell us the products and how many rolls, or send the bill of quantities. A roof area works too.",
  },
  {
    title: "Get a trade quote",
    text: "We confirm price, availability and delivery for the volume you need.",
  },
  {
    title: "Pay and we load",
    text: "Once payment is confirmed, your order is loaded for delivery to site or collection.",
  },
];

export interface ExpansionLine {
  slug: string;
  name: string;
  text: string;
}

/**
 * Product lines SSG may add. Buyers register interest: the requests tell SSG which
 * line has real demand before money goes into stock.
 */
export const EXPANSION: ExpansionLine[] = [
  {
    slug: "thermal-insulation",
    name: "Roof insulation boards",
    text: "XPS and EPS boards that keep top-floor rooms cooler and protect the membrane.",
  },
  {
    slug: "liquid-waterproofing",
    name: "Liquid & cementitious waterproofing",
    text: "Brush-on coatings for wet areas, water tanks and details where rolls are awkward.",
  },
  {
    slug: "protection-boards",
    name: "Protection boards & drainage",
    text: "Boards that shield basement membranes from backfill and carry water away.",
  },
  {
    slug: "sealants-accessories",
    name: "Sealants, tapes & accessories",
    text: "Mastics, flashing tapes, gas torches and the extras crews run out of on site.",
  },
  {
    slug: "construction-chemicals",
    name: "Admixtures & repair mortars",
    text: "Waterproof concrete admixtures, bonding agents and repair mortars.",
  },
  {
    slug: "bitumen-emulsion",
    name: "Bitumen coatings & emulsion",
    text: "Cold-applied bitumen for foundations, damp-proofing and maintenance work.",
  },
];
