import type { Metadata } from "next";

import { CartView } from "@/components/store/CartView";

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="s-wrap">
      <header className="s-page-head">
        <h1 className="s-h1">Your order</h1>
        <p className="s-lead">Check quantities, then add your delivery details.</p>
      </header>
      <CartView />
    </div>
  );
}
