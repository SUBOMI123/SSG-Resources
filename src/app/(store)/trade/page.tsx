import { ArrowUpRight, FileText, PackageCheck, Truck, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ParallaxImage } from "@/components/store/motion/ParallaxImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/store/motion/Reveal";
import { PageHero } from "@/components/store/PageHero";
import { WhatsAppLink } from "@/components/store/WhatsAppLink";
import { AUDIENCES } from "@/content/marketing";
import { buildWhatsAppLink, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Trade accounts for contractors and stores",
  description: `Open a trade account with ${site.name} for wholesale waterproofing supply: volume pricing, planned deliveries and one contact for every order.`,
  alternates: { canonical: "/trade" },
};

const BENEFITS = [
  { icon: FileText, title: "Quotes against your BOQ", text: "Send the bill of quantities and get every waterproofing line priced together." },
  { icon: PackageCheck, title: "Supply you can plan on", text: "Tell us the project's phases and we'll hold the schedule with you." },
  { icon: Truck, title: "Delivery to site", text: "Loads go to site or to your store. Collection is available too." },
  { icon: Users, title: "One person to call", text: "The same contact handles your quotes, payments and deliveries." },
];

export default function TradePage() {
  const apply = buildWhatsAppLink(
    `Hello ${site.name}, I'd like to open a trade account.\nCompany:\nType of business:\nCity/State:\nTypical monthly volume:`,
  );

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Trade accounts", path: "/trade" },
        ]}
        eyebrow="Grow with us"
        title="Trade accounts for"
        accent="people who build."
        lead="For contractors, developers and stores that buy waterproofing regularly. Tell us who you are and what you buy, and we'll set up pricing that fits your volume."
        image={{ src: "/images/site/scaffold-building.jpg", alt: "" }}
      >
        <div className="s-btn-row">
          <WhatsAppLink className="s-btn s-btn-signal s-btn-lg" href={apply}>
            Apply on WhatsApp
          </WhatsAppLink>
          <Link href="/quote" className="s-btn s-btn-ghost s-btn-lg">
            Start with a quote <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      <section className="s-section s-section-light">
        <div className="s-wrap">
          <RevealGroup as="ul" className="s-benefits">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <RevealItem as="li" key={title}>
                <Icon size={32} strokeWidth={1.5} aria-hidden="true" />
                <h2 className="s-h3">{title}</h2>
                <p>{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="s-section s-section-dark">
        <div className="s-wrap s-split">
          <Reveal className="s-split-media">
            <ParallaxImage src="/images/stock/container-pallets.jpg" alt="Pallets of Insutech membrane rolls in a shipping container" sizes="(max-width: 900px) 100vw, 50vw" />
          </Reveal>
          <div>
            <Reveal>
              <p className="s-eyebrow">Who it&apos;s for</p>
              <h2 className="s-display s-display-lg">
                Buying by the <span className="s-signal-text">pallet?</span>
              </h2>
            </Reveal>
            <RevealGroup as="ul" className="s-audiences s-audiences-dark">
              {AUDIENCES.map((audience, index) => (
                <RevealItem as="li" key={audience.name}>
                  <span className="s-audience-index">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{audience.name}</h3>
                    <p>{audience.text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>
    </>
  );
}
