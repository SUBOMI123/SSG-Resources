import { displayNameForSku } from "@/content/catalog";
import { formatNaira } from "@/lib/format";
import type { OrderPublicSummary } from "@/types/order";

const PAYMENT_LABEL: Record<OrderPublicSummary["payment_status"], string> = {
  PENDING: "Waiting for payment",
  PARTIAL: "Part paid",
  PAID: "Paid",
  FAILED: "Payment didn't go through",
};

const FULFILLMENT_LABEL: Record<OrderPublicSummary["fulfillment_status"], string> = {
  PENDING: "Waiting for confirmation",
  CONFIRMED: "Confirmed, preparing delivery",
  DELIVERED: "Delivered",
};

/**
 * What anyone holding the order link can see. Links get forwarded on WhatsApp,
 * so personal details are reduced to a first name and the end of the phone number.
 */
export function OrderSummary({ order }: { order: OrderPublicSummary }) {
  const firstName = order.customer_name.trim().split(/\s+/)[0] ?? "";
  const phoneEnd = order.customer_phone.replace(/\D/g, "").slice(-4);

  return (
    <div className="s-panel">
      <dl className="s-status">
        <div>
          <dt>Payment</dt>
          <dd>{PAYMENT_LABEL[order.payment_status]}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{FULFILLMENT_LABEL[order.fulfillment_status]}</dd>
        </div>
      </dl>

      <ul className="s-summary">
        {order.items.map((item) => (
          <li key={`${item.product_slug}-${item.product_sku}`}>
            <div>
              <span>
                {displayNameForSku(item.product_sku, item.product_name)} <span className="s-muted">× {item.quantity}</span>
              </span>
              <span className="s-num">{formatNaira(item.line_total)}</span>
            </div>
          </li>
        ))}
      </ul>
      <dl className="s-summary">
        {order.amount_paid > 0 ? (
          <div>
            <dt>Paid so far</dt>
            <dd className="s-num">{formatNaira(order.amount_paid)}</dd>
          </div>
        ) : null}
        <div className="s-summary-total">
          <dt>{order.amount_paid > 0 ? "Left to pay" : "Total before delivery"}</dt>
          <dd className="s-num">{formatNaira(order.amount_paid > 0 ? order.balance_due : order.total)}</dd>
        </div>
      </dl>

      <p className="s-small s-muted s-stack-top">
        Ordered by {firstName}
        {phoneEnd ? `, phone ending ${phoneEnd}` : ""}, on{" "}
        {new Date(order.created_at).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })}.
      </p>
    </div>
  );
}
