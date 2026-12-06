"use client";

import Link from "next/link";
import { useState } from "react";

import { MAX_LINE_QUANTITY, useCart, type CartProduct } from "./cart";

/** The product page's buy box: quantity, Add to order, and a confirmation that says where it went. */
export function AddToOrder({ product }: { product: CartProduct }) {
  const countLabel = product.unit ? `${product.unit}s` : null;
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState<number | null>(null);

  function update(next: number) {
    if (!Number.isFinite(next)) return;
    setQuantity(Math.min(Math.max(Math.round(next), 1), MAX_LINE_QUANTITY));
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        add(product, quantity);
        setAdded(quantity);
      }}
    >
      <div className="s-qty-row">
        <div className="s-qty">
          <button
            type="button"
            onClick={() => update(quantity - 1)}
            disabled={quantity <= 1}
            aria-label="One less"
          >
            −
          </button>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_LINE_QUANTITY}
            value={quantity}
            onChange={(event) => update(Number(event.target.value))}
            aria-label={countLabel ? `Quantity in ${countLabel}` : "Quantity"}
          />
          <button type="button" onClick={() => update(quantity + 1)} aria-label="One more">
            +
          </button>
        </div>
        {countLabel ? <span className="s-muted s-small">{countLabel}</span> : null}
      </div>

      <button type="submit" className="s-btn s-btn-lg s-btn-block">
        Add to order
      </button>

      <div aria-live="polite">
        {added !== null ? (
          <p className="s-added">
            <strong>
              Added {added} to your order.
            </strong>
            <Link href="/cart" className="s-link">
              Review order and send
            </Link>
          </p>
        ) : null}
      </div>
    </form>
  );
}
