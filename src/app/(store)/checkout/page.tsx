import type { Metadata } from "next";

import { CheckoutView } from "@/components/store/CheckoutView";

export const metadata: Metadata = {
  title: "Delivery details",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="s-wrap">
      <header className="s-page-head">
        <h1 className="s-h1">Delivery details</h1>
        <p className="s-lead">Tell us who you are and where the site is. It takes under a minute.</p>
      </header>
      <CheckoutView />
    </div>
  );
}
