import Image from "next/image";

import { Breadcrumbs } from "./Breadcrumbs";
import { Reveal } from "./motion/Reveal";

/** The dark band that opens every inner page: breadcrumbs, title, lead, optional photo. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  accent,
  lead,
  image,
  children,
}: {
  crumbs: { name: string; path: string }[];
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: string;
  image?: { src: string; alt: string };
  children?: React.ReactNode;
}) {
  return (
    <section className={`s-page-hero ${image ? "has-image" : ""}`}>
      {image ? (
        <div className="s-page-hero-media" aria-hidden="true">
          <Image src={image.src} alt="" fill priority sizes="100vw" className="s-cover" />
        </div>
      ) : null}
      <div className="s-wrap s-page-hero-content">
        <Breadcrumbs items={crumbs} />
        <Reveal>
          <p className="s-eyebrow">{eyebrow}</p>
          <h1 className="s-display s-display-xl">
            {title}
            {accent ? (
              <>
                {" "}
                <span className="s-signal-text">{accent}</span>
              </>
            ) : null}
          </h1>
          {lead ? <p className="s-page-lead">{lead}</p> : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
