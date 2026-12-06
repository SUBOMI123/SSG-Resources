"use client";

import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Logo } from "./Logo";

const NAV = [
  { href: "/products", label: "Products" },
  { href: "/solutions", label: "Solutions" },
  { href: "/trade", label: "Trade accounts" },
  { href: "/delivery", label: "Delivery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({
  categories,
  whatsappNumber,
}: {
  categories: { slug: string; name: string }[];
  whatsappNumber: string | null;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("s-menu-open", open);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="s-topbar">
        <div className="s-wrap s-topbar-row">
          <p>
            <span className="s-topbar-tag">Wholesale only</span>
            Trade supply of waterproofing for contractors, developers and building-material stores.
          </p>
          {whatsappNumber ? (
            <a href={`tel:${whatsappNumber.replace(/[^\d+]/g, "")}`} className="s-topbar-phone">
              <Phone size={14} aria-hidden="true" />
              {whatsappNumber}
            </a>
          ) : null}
        </div>
      </div>

      <header className={`s-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="s-wrap s-header-row">
          <Link href="/" className="s-logo-link" aria-label="SSG Resources home">
            <Logo />
          </Link>

          <nav className="s-nav" aria-label="Main">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={isActive(item.href) ? "is-active" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="s-header-actions">
            <Link href="/quote" className="s-btn s-btn-signal s-header-cta">
              Request a quote
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="s-menu-btn"
              aria-expanded={open}
              aria-controls="s-mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              <span className="s-sr">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="s-mobile-menu"
            className="s-mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
            >
              {[...NAV, { href: "/quote", label: "Request a quote" }].map((item) => (
                <motion.li
                  key={item.href}
                  variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
                >
                  <Link href={item.href}>{item.label}</Link>
                </motion.li>
              ))}
            </motion.ul>
            {categories.length ? (
              <div className="s-mobile-cats">
                <p className="s-eyebrow">Product ranges</p>
                {categories.map((category) => (
                  <Link key={category.slug} href={`/categories/${category.slug}`}>
                    {category.name}
                  </Link>
                ))}
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
