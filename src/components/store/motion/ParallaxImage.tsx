"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * A full-bleed photo that drifts slower than the page as it scrolls past.
 * The frame clips it, so the drift never shows an edge.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  priority = false,
  sizes = "100vw",
  strength = 12,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** How far the image travels, as a percentage of the frame height. */
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength / 2}%`, `${strength / 2}%`]);

  return (
    <div ref={ref} className={`s-parallax ${className ?? ""}`}>
      <motion.div className="s-parallax-inner" style={reduce ? undefined : { y, scale: 1 + strength / 100 }}>
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="s-cover" />
      </motion.div>
    </div>
  );
}
