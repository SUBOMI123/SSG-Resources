"use client";

import { motion } from "motion/react";

import { WhatsAppIcon } from "./WhatsAppIcon";

/** The round WhatsApp button fixed to the corner. Hidden when no number is set. */
export function FloatingWhatsApp({ href }: { href: string | null }) {
  if (!href) return null;
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="s-fab"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
    >
      <WhatsAppIcon />
    </motion.a>
  );
}
