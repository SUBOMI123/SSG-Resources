"use client";

import { useEffect, useState } from "react";

import { useCart, type CartProduct } from "./cart";

/** One-tap add from a product list. The button confirms in place, so the buyer can keep browsing. */
export function QuickAdd({ product, disabled }: { product: CartProduct; disabled: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2200);
    return () => window.clearTimeout(timer);
  }, [added]);

  if (disabled) {
    return (
      <button type="button" className="s-btn s-btn-outline" disabled>
        Out of stock
      </button>
    );
  }

  return (
    <button
      type="button"
      className="s-btn s-btn-outline"
      onClick={() => {
        add(product, 1);
        setAdded(true);
      }}
      aria-label={added ? `Added ${product.name} to your order` : `Add ${product.name} to your order`}
    >
      <span aria-live="polite">{added ? "Added" : "Add to order"}</span>
    </button>
  );
}
