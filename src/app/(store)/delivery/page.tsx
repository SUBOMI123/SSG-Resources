import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/store/Breadcrumbs";
import { WhatsAppIcon } from "@/components/store/WhatsAppIcon";
import { buildWhatsAppLink, site } from "@/content/site";

// Reads the WhatsApp number from the environment at request time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Delivery and payment",
  description: `How ordering, payment and site delivery work at ${site.name}. Prices are shown online; payment and delivery are confirmed with our team on WhatsApp.`,
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  return (
    <div className="s-wrap">
      <header className="s-page-head">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Delivery and payment", path: "/delivery" },
          ]}
        />
        <h1 className="s-h1">Delivery and payment</h1>
      </header>

      <div className="s-prose">
        <h2 className="s-h3">How an order works</h2>
        <p>
          Add products to your order and give us your phone number and site address. We save the order, hold the stock
          and open WhatsApp with the order written out. Send that message and our team replies to confirm payment and
          delivery.
        </p>

        <h2 className="s-h3">Delivery</h2>
        {site.deliveryAreas.length ? <p>We deliver to {site.deliveryAreas.join(", ")}.</p> : null}
        {site.deliveryNotes.length ? (
          <ul>
            {site.deliveryNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        ) : null}
        <p>
          The delivery cost depends on where the site is and how much you order. We confirm it with you on WhatsApp
          before you pay.
        </p>

        <h2 className="s-h3">Payment</h2>
        {site.paymentMethods.length ? (
          <>
            <p>You can pay by:</p>
            <ul>
              {site.paymentMethods.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
          </>
        ) : (
          <p>Our team sends payment details on WhatsApp once your order is confirmed.</p>
        )}

        <h2 className="s-h3">Large orders</h2>
        <p>
          For a whole roof or a big site, send the measurements on WhatsApp and we&apos;ll reply with a price for the lot.
        </p>
        <div className="s-btn-row s-stack-top">
          <a
            className="s-btn"
            href={buildWhatsAppLink(`Hello ${site.name}, I have a question about delivery.`)}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            Ask about delivery on WhatsApp
          </a>
          <Link href="/products" className="s-btn s-btn-outline">
            Browse products
          </Link>
        </div>
      </div>
    </div>
  );
}
