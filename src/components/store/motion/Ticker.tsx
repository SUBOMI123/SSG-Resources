"use client";

import { useReducedMotion } from "motion/react";
import Marquee from "react-fast-marquee";

/** A slow, endless strip of words. Stands still for reduced motion. */
export function Ticker({ items, speed = 40 }: { items: string[]; speed?: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="s-ticker" aria-label={items.join(", ")}>
      <Marquee speed={speed} autoFill play={!reduce} pauseOnHover>
        {items.map((word) => (
          <span key={word} className="s-ticker-item" aria-hidden="true">
            {word}
            <span className="s-ticker-dot" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
