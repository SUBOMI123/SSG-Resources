"use client";

import { useEffect, useState } from "react";

import { useCart } from "./cart";

export type FreshStatus = "checking" | "ready" | "offline";

export interface FreshInfo {
  /** Slugs that are no longer for sale. */
  missing: string[];
  /** Slugs that are out of stock now. */
  outOfStock: string[];
  /** Slugs whose price changed since they were added. */
  repriced: string[];
}

/**
 * Brings the saved order up to today's names and prices. The server recomputes totals
 * at checkout anyway; this keeps what the buyer sees honest before they send it.
 */
export function useFreshPrices(): { status: FreshStatus; info: FreshInfo } {
  const { lines, ready, replace } = useCart();
  const [status, setStatus] = useState<FreshStatus>("checking");
  const [info, setInfo] = useState<FreshInfo>({ missing: [], outOfStock: [], repriced: [] });
  const slugKey = lines.map((line) => line.slug).sort().join(",");

  useEffect(() => {
    if (!ready) return;
    if (!slugKey) {
      setStatus("ready");
      return;
    }

    let cancelled = false;
    setStatus("checking");

    fetch(`/api/catalog?slugs=${encodeURIComponent(slugKey)}`)
      .then((response) => {
        if (!response.ok) throw new Error("catalog unavailable");
        return response.json() as Promise<{
          products: { slug: string; name: string; price: number; unit: string | null; stock: string }[];
        }>;
      })
      .then(({ products }) => {
        if (cancelled) return;
        const bySlug = new Map(products.map((product) => [product.slug, product]));
        const missing: string[] = [];
        const outOfStock: string[] = [];
        const repriced: string[] = [];

        const next = lines.map((line) => {
          const fresh = bySlug.get(line.slug);
          if (!fresh) {
            missing.push(line.slug);
            return line;
          }
          if (fresh.stock === "out") outOfStock.push(line.slug);
          if (fresh.price !== line.price) repriced.push(line.slug);
          return { ...line, name: fresh.name, price: fresh.price, unit: fresh.unit };
        });

        if (repriced.length || next.some((line, index) => line.name !== lines[index].name)) {
          replace(next);
        }
        setInfo({ missing, outOfStock, repriced });
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("offline");
      });

    return () => {
      cancelled = true;
    };
    // Only re-check when the set of products changes, not on every quantity change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, slugKey]);

  return { status, info };
}
