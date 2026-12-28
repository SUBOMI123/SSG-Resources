import { displayNameForSku } from "@/content/catalog";
import { formatNaira } from "@/lib/format";
import type { OrderPublicSummary } from "@/types/order";

const DEFAULT_WHATSAPP_NUMBER = "+234 800 000 0000";

function sanitizePhoneNumber(value: string) {
  return value.replace(/\D/g, "");
}

/**
 * The business WhatsApp number from BUSINESS_WHATSAPP_NUMBER. In development a dummy
 * number stands in; in production an unset number returns null, so pages hide their
 * WhatsApp buttons instead of crashing or sending buyers to a number nobody reads.
 * `npm run release:check:prod` and /api/health flag the missing setting.
 */
export function getBusinessWhatsAppDisplayNumber(): string | null {
  const configured = process.env.BUSINESS_WHATSAPP_NUMBER?.trim();
  if (configured) {
    return configured;
  }

  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return DEFAULT_WHATSAPP_NUMBER;
}

export function getBusinessWhatsAppNumber(): string | null {
  const display = getBusinessWhatsAppDisplayNumber();
  return display ? sanitizePhoneNumber(display) : null;
}

export function buildCheckoutWhatsAppUrl(order: Pick<
  OrderPublicSummary,
  "reference" | "customer_name" | "customer_phone" | "delivery_address" | "total" | "items"
>): string | null {
  const lines = [
    `Hello SSG Global Resources, I want to confirm this order.`,
    "",
    `Order reference: ${order.reference}`,
    `Customer name: ${order.customer_name}`,
    `Customer phone: ${order.customer_phone}`,
    `Delivery address: ${order.delivery_address}`,
    "",
    "Items:",
    ...order.items.map(
      (item) =>
        `- ${displayNameForSku(item.product_sku, item.product_name)} x ${item.quantity} (${formatNaira(item.line_total)})`,
    ),
    "",
    `Total before delivery: ${formatNaira(order.total)}`,
    "Please confirm payment and delivery.",
  ];

  const number = getBusinessWhatsAppNumber();
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}` : null;
}
