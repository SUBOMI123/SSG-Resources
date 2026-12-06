/**
 * Business facts shown on the storefront and in search results.
 *
 * Only fill a field with something true. Empty fields (null or []) are hidden
 * from the site and left out of structured data. Never put a placeholder here.
 */

import { getBusinessWhatsAppDisplayNumber, getBusinessWhatsAppNumber } from "@/lib/whatsapp";

export interface SiteFacts {
  name: string;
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
}

export const site: SiteFacts = {
  name: "SSG Resources",
  description:
    "Waterproofing membranes, mineral-finish rolls, primer and other construction materials. See prices and stock, then order on WhatsApp for delivery to site.",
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
};

/**
 * The WhatsApp number buyers send orders to, from BUSINESS_WHATSAPP_NUMBER. Server only.
 * Falls back to a dummy number in development and throws in production, so a live
 * site never sends buyers to a number nobody reads.
 */
export function getWhatsAppDisplayNumber(): string {
  return getBusinessWhatsAppDisplayNumber();
}

export function getWhatsAppDigits(): string {
  return getBusinessWhatsAppNumber();
}

export function isWhatsAppConfigured(): boolean {
  return Boolean(process.env.BUSINESS_WHATSAPP_NUMBER?.trim());
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${getWhatsAppDigits()}?text=${encodeURIComponent(message)}`;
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
