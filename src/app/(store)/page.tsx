import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { HomeHero } from "@/components/store/HomeHero";
import { JsonLd, organizationData, websiteData } from "@/components/store/JsonLd";
import { Carousel } from "@/components/store/motion/Carousel";
import { ParallaxImage } from "@/components/store/motion/ParallaxImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/store/motion/Reveal";
import { StatNumber } from "@/components/store/motion/StatNumber";
import { Ticker } from "@/components/store/motion/Ticker";
import { ProductCard } from "@/components/store/ProductCard";
import { SectionHead } from "@/components/store/SectionHead";
import { AUDIENCES, EXPANSION, ORDER_STEPS, SOLUTIONS } from "@/content/marketing";
import { site } from "@/content/site";
import { listCategorySummaries, listStoreProducts } from "@/lib/storefront";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Wholesale waterproofing membranes in Nigeria` },
  description: site.description,
  alternates: { canonical: "/" },
};

const APPLICATIONS = [
  "Flat roofs",
  "Basements",
  "Foundations",
  "Terraces",
  "Balconies",
  "Bathrooms",
  "Podiums",
  "Water-retaining slabs",
];

export default async function HomePage() {
  const products = await listStoreProducts();
  const categories = await listCategorySummaries(products);
  const membranes = products.filter((product) => product.kind === "membrane");
  const thicknesses = [...new Set(membranes.map((product) => product.thicknessMm).filter(Boolean))].sort();

  const facts = [
    thicknesses.length ? `Torch-on membranes ${thicknesses[0]}–${thicknesses.at(-1)} mm` : null,
    categories.some((c) => c.slug === "mineral-finish-rolls") ? "Mineral cap rolls" : null,
    categories.some((c) => c.slug === "primers") ? "Bitumen primer" : null,
    "Sold by the pallet",
  ].filter((fact): fact is string => Boolean(fact));

  return (
    <>
      <JsonLd data={websiteData()} />
      <JsonLd data={organizationData()} />

      <HomeHero
        lines={["Waterproofing", "by the pallet,", "not the roll."]}
        accentLine={1}
        lead="SSG Global Resources supplies bitumen membranes, mineral cap rolls and primer to contractors, developers and building-material stores across Nigeria. Send your quantities and we'll quote trade prices."
        facts={facts}
        suppliers={site.suppliers.map((supplier) => supplier.name)}
      />

      <Ticker items={APPLICATIONS} />

      {/* The range */}
      <section className="s-section s-section-light" aria-labelledby="range-title">
        <div className="s-wrap">
          <SectionHead
            id="range-title"
            eyebrow="The range"
            title="Everything the roof"
            accent="needs, in bulk."
            text="Primer, membrane and cap roll: the full build-up from one supplier, so a job never stalls waiting on one missing layer."
          >
            <Link href="/products" className="s-link-arrow">
              Full catalogue <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </SectionHead>

          <RevealGroup as="ul" className="s-range">
            {categories.map((category, index) => (
              <RevealItem as="li" key={category.slug}>
                <Link href={`/categories/${category.slug}`} className="s-range-item">
                  <span className="s-range-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="s-range-name">{category.name}</span>
                  <span className="s-range-short">{category.short}</span>
                  <span className="s-range-count">
                    {category.productCount} {category.productCount === 1 ? "product" : "products"}
                  </span>
                  <ArrowUpRight className="s-range-arrow" size={28} aria-hidden="true" />
                  {category.image ? (
                    <span className="s-range-peek" aria-hidden="true">
                      <Image src={category.image.src} alt="" fill sizes="280px" className="s-cover" />
                    </span>
                  ) : null}
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Featured line, spec breakdown */}
      {membranes.length ? (
        <section className="s-section s-section-dark s-feature" aria-labelledby="feature-title">
          <div className="s-wrap s-feature-grid">
            <Reveal className="s-feature-copy">
              <p className="s-eyebrow">Most ordered</p>
              <h2 id="feature-title" className="s-display s-display-lg">
                Bitumen
                <br />
                <span className="s-signal-text">membranes</span>
              </h2>
              <p className="s-feature-lead">
                Modified-bitumen rolls torched onto primed concrete. The core of every flat roof, basement and wet
                area we supply.
              </p>

              <dl className="s-spec-groups">
                <div>
                  <dt>Used for</dt>
                  <dd>
                    <ul className="s-chips">
                      {["Roofs", "Basements", "Foundations", "Wet areas", "Terraces"].map((use) => (
                        <li key={use}>{use}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Thicknesses</dt>
                  <dd>
                    <ul className="s-chips">
                      {thicknesses.map((mm) => (
                        <li key={mm}>{mm} mm</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Supplied as</dt>
                  <dd>
                    <ul className="s-chips">
                      <li>Rolls</li>
                      <li>Full pallets</li>
                      <li>Mixed loads</li>
                    </ul>
                  </dd>
                </div>
              </dl>

              <div className="s-btn-row">
                <Link href="/categories/waterproofing-membranes" className="s-btn s-btn-signal">
                  See the membranes <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link href="/quote" className="s-btn s-btn-ghost">
                  Price a load <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal className="s-feature-media" delay={0.15}>
              <Image
                src="/images/products/membrane-rolls-pair.webp"
                alt="Two bitumen membrane rolls"
                width={1100}
                height={825}
                sizes="(max-width: 900px) 90vw, 600px"
              />
              {thicknesses.length ? (
                <span className="s-feature-tag">
                  {thicknesses[0]}–{thicknesses.at(-1)} mm
                </span>
              ) : null}
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Products */}
      {products.length ? (
        <section className="s-section s-section-light" aria-labelledby="products-title">
          <div className="s-wrap">
            <SectionHead
              id="products-title"
              eyebrow="Catalogue"
              title="Stocked and"
              accent="ready to load."
              text="Specs and use for every product. Prices are quoted for the volume you order."
            />
            <Reveal>
              <Carousel label="Products">
                {products.map((product, index) => (
                  <ProductCard key={product.slug} product={product} priority={index < 2} />
                ))}
              </Carousel>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Proof figures, only when the business has filled them in */}
      {site.stats.length ? (
        <section className="s-section s-section-dark s-stats" aria-label="SSG in numbers">
          <div className="s-wrap">
            <ul className="s-stats-row">
              {site.stats.map((stat) => (
                <li key={stat.label}>
                  <StatNumber value={stat.value} suffix={stat.suffix} />
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Solutions */}
      <section className="s-section s-section-dark" aria-labelledby="solutions-title">
        <div className="s-wrap">
          <SectionHead
            id="solutions-title"
            eyebrow="Systems, not single rolls"
            title="Built for"
            accent="Nigerian weather."
            text="Heavy rain, standing water and hard sun. Each build-up lists exactly what to order, layer by layer."
          >
            <Link href="/solutions" className="s-link-arrow s-link-arrow-light">
              All solutions <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </SectionHead>
          <Reveal>
            <Carousel label="Solutions" autoplay className="s-carousel-wide">
              {SOLUTIONS.map((solution, index) => (
                <Link key={solution.slug} href={`/solutions#${solution.slug}`} className="s-scard">
                  <div className="s-scard-media">
                    <Image src={solution.image.src} alt={solution.image.alt} fill sizes="(max-width: 700px) 85vw, 520px" className="s-cover" />
                  </div>
                  <div className="s-scard-body">
                    <span className="s-scard-index">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{solution.name}</h3>
                    <p>{solution.text}</p>
                    <span className="s-pcard-more">
                      View build-up <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </Carousel>
          </Reveal>
        </div>
      </section>

      {/* Who we supply */}
      <section className="s-section s-section-light" aria-labelledby="who-title">
        <div className="s-wrap s-split">
          <Reveal className="s-split-media">
            <ParallaxImage src="/images/site/blockwork.jpg" alt="Builder working on a blockwork wall" sizes="(max-width: 900px) 100vw, 50vw" />
          </Reveal>
          <div>
            <Reveal>
              <p className="s-eyebrow">Who we supply</p>
              <h2 id="who-title" className="s-display s-display-lg">
                Trade only.
                <br />
                <span className="s-signal-text-dark">Volume pricing.</span>
              </h2>
            </Reveal>
            <RevealGroup as="ul" className="s-audiences">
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
            <Reveal>
              <Link href="/trade" className="s-btn s-btn-dark">
                Open a trade account <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How ordering works */}
      <section className="s-section s-steps-band" aria-labelledby="steps-title">
        <ParallaxImage src="/images/site/materials-truck.jpg" alt="" className="s-band-bg" strength={18} />
        <div className="s-band-shade" aria-hidden="true" />
        <div className="s-wrap s-band-content">
          <SectionHead
            id="steps-title"
            eyebrow="How trade orders work"
            title="Quantities in,"
            accent="truck out."
          />
          <RevealGroup as="ol" className="s-steps">
            {ORDER_STEPS.map((step, index) => (
              <RevealItem as="li" key={step.title}>
                <span className="s-step-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          {site.minimumOrder ? <p className="s-steps-note">Minimum order: {site.minimumOrder}</p> : null}
        </div>
      </section>

      {/* Expansion */}
      <section className="s-section s-section-light" aria-labelledby="next-title">
        <div className="s-wrap">
          <SectionHead
            id="next-title"
            eyebrow="Growing the range"
            title="What should we"
            accent="stock next?"
            text="We're adding lines our buyers ask for most. Tell us what you'd order and in what volume, and we'll come back to you first when it lands."
          />
          <RevealGroup as="ul" className="s-next-grid">
            {EXPANSION.map((line) => (
              <RevealItem as="li" key={line.slug}>
                <Link href={`/quote?interest=${line.slug}`} className="s-next-card">
                  <span className="s-next-tag">Coming soon</span>
                  <h3>{line.name}</h3>
                  <p>{line.text}</p>
                  <span className="s-pcard-more">
                    Register interest <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
