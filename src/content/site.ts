/**
 * Business facts shown on the storefront and in search results.
 *
 * Only fill a field with something true. Empty fields (null or []) are hidden
 * from the site and left out of structured data. Never put a placeholder here.
 */

import { getBusinessWhatsAppDisplayNumber, getBusinessWhatsAppNumber } from "@/lib/whatsapp";

export interface SiteFacts {
  name: string;
  /** The registered company name, for structured data and invoices. */
  legalName: string;
  description: string;
  /** Street address, e.g. "12 Example Road, Ikeja". Enables LocalBusiness data when set with city. */
  streetAddress: string | null;
  city: string | null;
  state: string | null;
  /** Cities or states SSG delivers to, e.g. ["Lagos", "Ogun"]. */
  deliveryAreas: string[];
  /** Opening hours as buyers read them, e.g. ["Monday to Friday, 8 am to 6 pm"]. */
  openingHours: string[];
  /** A phone number for calls, if different from WhatsApp. */
  phone: string | null;
  email: string | null;
  /** How buyers pay, e.g. ["Bank transfer", "Cash on delivery in Lagos"]. */
  paymentMethods: string[];
  /** Delivery cost and timing, in plain sentences. */
  deliveryNotes: string[];
  /** Instagram, Facebook etc. profile URLs. */
  socialProfiles: string[];
  /**
   * Manufacturers whose products SSG stocks. Only list brands you buy from today.
   * "authorised" claims a formal distributor agreement: set it only if you hold one.
   */
  suppliers: { name: string; origin: string; authorised: boolean }[];
  /** The smallest order you take, as buyers read it, e.g. "One pallet (20 rolls)". */
  minimumOrder: string | null;
  /** Proof figures, e.g. { value: 12, suffix: "+", label: "Years supplying" }. Real numbers only. */
  stats: { value: number; suffix?: string; label: string }[];
}

export const site: SiteFacts = {
  name: "SSG Global Resources",
  legalName: "SSG Global Resources Limited",
  description:
    "Wholesale supplier of bitumen waterproofing membranes, mineral-finish roofing rolls and primers in Nigeria. Trade quotes for contractors, developers and building-material stores.",
  streetAddress: null,
  city: null,
  state: null,
  deliveryAreas: [],
  openingHours: [],
  phone: null,
  email: null,
  paymentMethods: [],
  deliveryNotes: [],
  socialProfiles: [],
  // To confirm: the second supplier was given as "Bitunin". The likely match is BituNil
  // (Nile Waterproofing Materials, Alexandria, Egypt). Correct the name if it's another brand.
  suppliers: [
    { name: "Insutech", origin: "Egypt", authorised: false },
    { name: "BituNil", origin: "Egypt", authorised: false },
  ],
  minimumOrder: null,
  stats: [],
};

/**
 * The WhatsApp number buyers send orders to, from BUSINESS_WHATSAPP_NUMBER. Server only.
 * A dummy number in development; null in production when unset, and every WhatsApp
 * button is then hidden rather than pointing at a number nobody reads.
 */
export function getWhatsAppDisplayNumber(): string | null {
  return getBusinessWhatsAppDisplayNumber();
}

export function isWhatsAppConfigured(): boolean {
  return Boolean(process.env.BUSINESS_WHATSAPP_NUMBER?.trim());
}

export function buildWhatsAppLink(message: string): string | null {
  const digits = getBusinessWhatsAppNumber();
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null;
}

/** Public base URL for canonical links, sitemap and structured data. */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export function hasAddress(): boolean {
  return Boolean(site.streetAddress && site.city);
}
