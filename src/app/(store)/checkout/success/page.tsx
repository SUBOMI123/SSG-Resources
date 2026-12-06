import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { OrderSummary } from "@/components/store/OrderSummary";
import { WhatsAppIcon } from "@/components/store/WhatsAppIcon";
import { getOrderByReference } from "@/lib/orders";
import { buildCheckoutWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Send your order on WhatsApp",
  robots: { index: false, follow: false },
};

type SuccessPageProps = {
  searchParams: Promise<{ reference?: string }>;
};

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { reference } = await searchParams;
  if (!reference) notFound();

  const order = await getOrderByReference(reference);
  if (!order) notFound();

  return (
    <div className="s-wrap">
      <div className="s-two-col s-confirm-grid">
        <section className="s-confirm" aria-labelledby="confirm-title">
          <h1 id="confirm-title" className="s-h1">
            Order saved. Now send it on WhatsApp.
          </h1>
          <p className="s-lead">
            Your order <span className="s-ref">{order.reference}</span> is saved and the stock is held for you. Our team
            confirms payment and delivery once your WhatsApp message arrives.
          </p>
          <a className="s-btn s-btn-lg" href={buildCheckoutWhatsAppUrl(order)} target="_blank" rel="noreferrer">
            <WhatsAppIcon />
            Send order on WhatsApp
          </a>
          <p className="s-small s-muted s-stack-top">
            The message is written for you, with the reference, products and delivery address. Keep this page or{" "}
            <Link href={`/orders/${order.reference}`} className="s-link">
              track the order
            </Link>{" "}
            later.
          </p>
        </section>

        <aside aria-label="Order summary" className="s-confirm-aside">
          <OrderSummary order={order} />
        </aside>
      </div>
    </div>
  );
}
