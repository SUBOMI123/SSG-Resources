import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { OrderSummary } from "@/components/store/OrderSummary";
import { WhatsAppIcon } from "@/components/store/WhatsAppIcon";
import { buildWhatsAppLink, site } from "@/content/site";
import { getOrderByReference } from "@/lib/orders";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Track your order",
  robots: { index: false, follow: false },
};

type OrderPageProps = {
  params: Promise<{ reference: string }>;
};

export default async function OrderTrackingPage({ params }: OrderPageProps) {
  const { reference } = await params;
  const order = await getOrderByReference(reference);
  if (!order) notFound();

  return (
    <div className="s-wrap">
      <div className="s-two-col s-confirm-grid">
        <section className="s-confirm" aria-labelledby="track-title">
          <h1 id="track-title" className="s-h1">
            Order <span className="s-ref">{order.reference}</span>
          </h1>
          <p className="s-lead">
            Questions about this order, payment or delivery? Message the team with the reference and we&apos;ll pick it
            up from there.
          </p>
          <div className="s-btn-row">
            <a
              className="s-btn s-btn-lg"
              href={buildWhatsAppLink(`Hello ${site.name}, I'm asking about order ${order.reference}.`)}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              Message us about this order
            </a>
            <Link href="/products" className="s-btn s-btn-outline s-btn-lg">
              Keep shopping
            </Link>
          </div>
        </section>
        <aside aria-label="Order details" className="s-confirm-aside">
          <OrderSummary order={order} />
        </aside>
      </div>
    </div>
  );
}
