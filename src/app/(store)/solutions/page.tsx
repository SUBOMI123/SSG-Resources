import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ParallaxImage } from "@/components/store/motion/ParallaxImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/store/motion/Reveal";
import { PageHero } from "@/components/store/PageHero";
import { SOLUTIONS } from "@/content/marketing";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Waterproofing solutions: roofs, basements, wet areas",
  description: `Membrane build-ups for exposed flat roofs, basements and foundations, wet areas and terraces, with the products to order for each. Supplied wholesale by ${site.name}.`,
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ]}
        eyebrow="Solutions"
        title="The right build-up"
        accent="for the job."
        lead="Each system below lists the layers from the top down, so you can order the full set in one quote."
        image={{ src: "/images/site/roofer-flat-roof.jpg", alt: "" }}
      />

      <section className="s-section s-section-light">
        <div className="s-wrap s-solutions">
          {SOLUTIONS.map((solution, index) => (
            <article key={solution.slug} id={solution.slug} className={`s-solution ${index % 2 ? "is-flipped" : ""}`}>
              <Reveal className="s-solution-media">
                <ParallaxImage src={solution.image.src} alt={solution.image.alt} sizes="(max-width: 900px) 100vw, 50vw" />
              </Reveal>
              <div className="s-solution-copy">
                <Reveal>
                  <p className="s-eyebrow">{String(index + 1).padStart(2, "0")} · System</p>
                  <h2 className="s-display s-display-md">{solution.name}</h2>
                  <p className="s-prose-lead">{solution.text}</p>
                </Reveal>
                <RevealGroup as="ol" className="s-layers" >
                  {solution.buildUp.map((layer, layerIndex) => (
                    <RevealItem as="li" key={layer}>
                      <span>{layerIndex + 1}</span>
                      {layer}
                    </RevealItem>
                  ))}
                </RevealGroup>
                <Reveal>
                  <Link href="/quote" className="s-btn s-btn-dark">
                    Quote this build-up <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="s-section s-section-dark s-section-tight">
        <div className="s-wrap s-note-band">
          <p>
            These are typical build-ups for buyers comparing options. The project&apos;s engineer or applicator should
            confirm the specification for each site.
          </p>
        </div>
      </section>
    </>
  );
}
