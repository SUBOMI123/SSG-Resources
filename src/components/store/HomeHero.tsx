"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function HomeHero({
  lines,
  accentLine,
  lead,
  facts,
  suppliers,
}: {
  lines: string[];
  accentLine: number;
  lead: string;
  facts: string[];
  suppliers: string[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="s-hero" aria-labelledby="hero-title">
      <motion.div className="s-hero-media" style={reduce ? undefined : { y: imageY, scale: imageScale }}>
        <Image
          src="/images/site/site-team.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="s-cover"
        />
      </motion.div>
      <div className="s-hero-shade" aria-hidden="true" />

      <motion.div className="s-wrap s-hero-content" style={reduce ? undefined : { y: contentY, opacity: fade }}>
        <motion.p
          className="s-eyebrow s-eyebrow-light"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Wholesale waterproofing supply · Nigeria
        </motion.p>

        <h1 id="hero-title" className="s-display s-display-xl s-hero-title">
          {lines.map((line, index) => (
            <span key={line} className="s-line-mask">
              <motion.span
                className={index === accentLine ? "s-signal-text" : undefined}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease, delay: 0.15 + index * 0.1 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="s-hero-lead"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.6 }}
        >
          {lead}
        </motion.p>

        <motion.div
          className="s-btn-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.75 }}
        >
          <Link href="/quote" className="s-btn s-btn-signal s-btn-lg">
            Request a trade quote
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
          <Link href="/products" className="s-btn s-btn-ghost s-btn-lg">
            Browse the catalogue
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="s-hero-base"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="s-wrap s-hero-base-row">
          {suppliers.length ? (
            <p className="s-hero-suppliers">
              <span>Stocking</span>
              {suppliers.map((name) => (
                <strong key={name}>{name}</strong>
              ))}
            </p>
          ) : null}
          <ul className="s-hero-facts">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
