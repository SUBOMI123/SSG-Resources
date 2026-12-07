import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/store/motion/Reveal";
import { PageHero } from "@/components/store/PageHero";
import { ORDER_STEPS } from "@/content/marketing";
import { site } from "@/content/site";

// Site facts can come from the environment at request time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Delivery and payment",
  description: `How trade orders, payment and delivery to site work at ${site.name}, wholesale supplier of waterproofing materials.`,
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Delivery and payment", path: "/delivery" },
        ]}
        eyebrow="Logistics"
        title="Delivery"
        accent="and payment."
        lead="Every order is quoted, so the delivery cost and date are agreed before you pay."
        image={{ src: "/images/site/materials-truck.jpg", alt: "" }}
      />

      <section className="s-section s-section-light">
        <div className="s-wrap s-prose-grid">
          <Reveal className="s-prose">
            <h2 className="s-h3">How an order works</h2>
            <ol className="s-numbered">
              {ORDER_STEPS.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}.</strong> {step.text}
                </li>
              ))}
            </ol>

            <h2 className="s-h3">Delivery</h2>
            {site.deliveryAreas.length ? <p>We deliver to {site.deliveryAreas.join(", ")}.</p> : null}
            {site.deliveryNotes.length ? (
              <ul>
                {site.deliveryNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            ) : null}
            <p>The delivery cost depends on the load and where the site is. It&apos;s included in your quote.</p>

            <h2 className="s-h3">Payment</h2>
            {site.paymentMethods.length ? (
              <ul>
                {site.paymentMethods.map((method) => (
                  <li key={method}>{method}</li>
                ))}
              </ul>
            ) : (
              <p>Payment details come with your quote. Orders are loaded once payment is confirmed.</p>
            )}

            {site.minimumOrder ? (
              <>
                <h2 className="s-h3">Minimum order</h2>
                <p>{site.minimumOrder}</p>
              </>
            ) : null}

            <div className="s-btn-row">
              <Link href="/quote" className="s-btn s-btn-dark">
                Request a quote <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
