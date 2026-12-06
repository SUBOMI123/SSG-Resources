"use client";

import NumberFlow from "@number-flow/react";
import { useInView } from "motion/react";
import { useRef } from "react";

/** A figure that rolls up from zero the first time it scrolls into view (NumberFlow). */
export function StatNumber({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <span ref={ref} className="s-stat-num">
      <NumberFlow value={seen ? value : 0} suffix={suffix} willChange />
    </span>
  );
}
