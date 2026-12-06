import { Reveal } from "./motion/Reveal";

/** Eyebrow, big headline and an optional side paragraph, as every home section opens. */
export function SectionHead({
  eyebrow,
  title,
  accent,
  text,
  id,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Words after the title, set in the signal colour. */
  accent?: string;
  text?: string;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal as="header" className="s-section-head">
      <div>
        <p className="s-eyebrow">{eyebrow}</p>
        <h2 className="s-display s-display-lg" id={id}>
          {title}
          {accent ? (
            <>
              {" "}
              <span className="s-signal-text">{accent}</span>
            </>
          ) : null}
        </h2>
      </div>
      {text || children ? (
        <div className="s-section-side">
          {text ? <p>{text}</p> : null}
          {children}
        </div>
      ) : null}
    </Reveal>
  );
}
