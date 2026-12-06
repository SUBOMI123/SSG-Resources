import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { OrderSummary } from "@/components/store/OrderSummary";
import { WhatsAppLink } from "@/components/store/WhatsAppLink";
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

  const whatsappUrl = buildCheckoutWhatsAppUrl(order);

  return (
    <div className="s-wrap">
      <div className="s-two-col s-confirm-grid">
        <section className="s-confirm" aria-labelledby="confirm-title">
          {whatsappUrl ? (
            <>
              <h1 id="confirm-title" className="s-h1">
                Order saved. Now send it on WhatsApp.
              </h1>
              <p className="s-lead">
                Your order <span className="s-ref">{order.reference}</span> is saved and the stock is held for you. Our
                team confirms payment and delivery once your WhatsApp message arrives.
              </p>
              <WhatsAppLink className="s-btn s-btn-lg" href={whatsappUrl}>
                Send order on WhatsApp
              </WhatsAppLink>
            </>
          ) : (
            <>
              <h1 id="confirm-title" className="s-h1">
                Order saved.
              </h1>
              <p className="s-lead">
                Your order <span className="s-ref">{order.reference}</span> is saved and the stock is held for you. Our
                team will contact you on the phone number you gave to confirm payment and delivery.
              </p>
            </>
          )}
          <p className="s-small s-muted s-stack-top">
            {whatsappUrl ? "The message is written for you, with the reference, products and delivery address. " : null}
            Keep this page or{" "}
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
