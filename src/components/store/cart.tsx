"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import type { DrawingKind } from "@/content/catalog";

/** Everything the cart needs to draw a line without asking the server. Prices are refreshed on the order page. */
export interface CartProduct {
  slug: string;
  name: string;
  price: number;
  unit: string | null;
  drawing: DrawingKind;
  thicknessMm?: number;
  band?: string;
  image?: { src: string; width: number; height: number; alt: string };
}

export interface CartLine extends CartProduct {
  quantity: number;
}

interface CartContextValue {
  lines: CartLine[];
  /** False until the saved order has been read from this device. */
  ready: boolean;
  count: number;
  subtotal: number;
  /** Changes each time something is added, so the header can acknowledge it. */
  addedAt: number;
  add: (product: CartProduct, quantity: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  replace: (lines: CartLine[]) => void;
  clear: () => void;
}

const STORAGE_KEY = "ssg-order-v1";
export const MAX_LINE_QUANTITY = 999;

const CartContext = createContext<CartContextValue | null>(null);

function clampQuantity(quantity: number) {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(Math.max(Math.round(quantity), 1), MAX_LINE_QUANTITY);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [addedAt, setAddedAt] = useState(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartLine[];
        if (Array.isArray(parsed)) {
          setLines(parsed.filter((line) => line && typeof line.slug === "string" && line.quantity > 0));
        }
      }
    } catch {
      // A broken saved order is dropped rather than blocking the page.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be full or disabled; the order still works for this visit.
    }
  }, [lines, ready]);

  // Keep several open tabs in step.
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== STORAGE_KEY) return;
      try {
        setLines(event.newValue ? (JSON.parse(event.newValue) as CartLine[]) : []);
      } catch {
        // ignore
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const add = useCallback((product: CartProduct, quantity: number) => {
    setLines((current) => {
      const existing = current.find((line) => line.slug === product.slug);
      if (existing) {
        return current.map((line) =>
          line.slug === product.slug
            ? { ...line, ...product, quantity: clampQuantity(line.quantity + quantity) }
            : line,
        );
      }
      return [...current, { ...product, quantity: clampQuantity(quantity) }];
    });
    setAddedAt(Date.now());
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setLines((current) =>
      current.map((line) => (line.slug === slug ? { ...line, quantity: clampQuantity(quantity) } : line)),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((current) => current.filter((line) => line.slug !== slug));
  }, []);

  const replace = useCallback((next: CartLine[]) => setLines(next), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      ready,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotal: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
      addedAt,
      add,
      setQuantity,
      remove,
      replace,
      clear,
    }),
    [lines, ready, addedAt, add, setQuantity, remove, replace, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
