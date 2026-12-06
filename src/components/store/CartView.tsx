"use client";

import Link from "next/link";

import { formatNaira, formatUnit } from "@/lib/format";

import { MAX_LINE_QUANTITY, useCart, type CartLine } from "./cart";
import { ProductVisual } from "./ProductVisual";
import { useFreshPrices, type FreshInfo } from "./useFreshPrices";

export function lineProblem(line: CartLine, info: FreshInfo): string | null {
  if (info.missing.includes(line.slug)) return "No longer sold. Remove it to continue.";
  if (info.outOfStock.includes(line.slug)) return "Out of stock now. Remove it to continue.";
  if (info.repriced.includes(line.slug)) return "Price updated since you added it.";
  return null;
}

export function blockingLines(lines: CartLine[], info: FreshInfo): CartLine[] {
  return lines.filter((line) => info.missing.includes(line.slug) || info.outOfStock.includes(line.slug));
}

export function CartView() {
  const { lines, ready, subtotal, setQuantity, remove } = useCart();
  const { status, info } = useFreshPrices();

  if (!ready) {
    return <div className="s-empty" aria-busy="true" />;
  }

  if (lines.length === 0) {
    return (
      <div className="s-empty">
        <h2 className="s-h2">Your order is empty</h2>
        <p>Add products from the catalogue and they&apos;ll wait here until you send the order.</p>
        <Link href="/products" className="s-btn s-btn-lg">
          Browse products
        </Link>
      </div>
    );
  }

  const blocked = blockingLines(lines, info);

  return (
    <div className="s-two-col">
      <section aria-labelledby="lines-title">
        <h2 id="lines-title" className="s-visually-hidden">
          Products in your order
        </h2>
        <ul className="s-lines">
          {lines.map((line) => {
            const problem = lineProblem(line, info);
            return (
              <li key={line.slug} className="s-line">
                <div className="s-line-art">
                  <ProductVisual product={line} context="cart" sizes="96px" />
                </div>
                <div>
                  <Link href={`/products/${line.slug}`} className="s-line-name">
                    {line.name}
                  </Link>
                  <p className="s-small s-muted s-num">
                    {formatNaira(line.price)} {formatUnit(line.unit)}
                  </p>
                  {problem ? <p className="s-small s-field-error">{problem}</p> : null}
                  <div className="s-line-controls">
                    <div className="s-qty">
                      <button
                        type="button"
                        onClick={() => setQuantity(line.slug, line.quantity - 1)}
                        disabled={line.quantity <= 1}
                        aria-label={`One less ${line.name}`}
                      >
                        −
                      </button>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={MAX_LINE_QUANTITY}
                        value={line.quantity}
                        onChange={(event) => {
                          const value = Number(event.target.value);
                          if (Number.isFinite(value) && value > 0) setQuantity(line.slug, value);
                        }}
                        aria-label={`Quantity of ${line.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity(line.slug, line.quantity + 1)}
                        aria-label={`One more ${line.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button type="button" className="s-text-btn" onClick={() => remove(line.slug)}>
                      Remove
                    </button>
                  </div>
                </div>
                <p className="s-line-total">{formatNaira(line.price * line.quantity)}</p>
              </li>
            );
          })}
        </ul>
        <p className="s-stack-top">
          <Link href="/products" className="s-link">
            Add more products
          </Link>
        </p>
      </section>

      <aside className="s-panel" aria-labelledby="summary-title">
        <h2 id="summary-title" className="s-h3">
          Order summary
        </h2>
        <dl className="s-summary s-stack-top">
          <div>
            <dt>Products</dt>
            <dd className="s-num">{formatNaira(subtotal)}</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>Confirmed on WhatsApp</dd>
          </div>
          <div className="s-summary-total">
            <dt>Total before delivery</dt>
            <dd className="s-num">{formatNaira(subtotal)}</dd>
          </div>
        </dl>
        {status === "offline" ? (
          <p className="s-small s-muted s-stack-top">
            We couldn&apos;t check today&apos;s prices. The total is checked again when you send the order.
          </p>
        ) : null}
        {blocked.length > 0 ? (
          <p className="s-small s-field-error s-stack-top">
            Remove the products marked above to continue.
          </p>
        ) : null}
        <div className="s-stack-top">
          {blocked.length > 0 || status === "checking" ? (
            <span className="s-btn s-btn-lg s-btn-block" aria-disabled="true">
              Continue to delivery details
            </span>
          ) : (
            <Link href="/checkout" className="s-btn s-btn-lg s-btn-block">
              Continue to delivery details
            </Link>
          )}
        </div>
      </aside>
    </div>
  );
}
