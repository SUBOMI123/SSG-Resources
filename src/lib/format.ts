const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  currencyDisplay: "narrowSymbol",
  maximumFractionDigits: 0,
});

/** ₦5,000 */
export function formatNaira(amount: number): string {
  return naira.format(Math.round(amount));
}

/** "per roll", or "each" when the unit isn't known. */
export function formatUnit(unit: string | null | undefined): string {
  return unit ? `per ${unit}` : "each";
}

export const STOCK_LABEL = {
  in: "In stock",
  low: "Only a few left",
  out: "Out of stock",
} as const;

/** Shortens text to a word boundary for meta descriptions. */
export function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "")}…`;
}
