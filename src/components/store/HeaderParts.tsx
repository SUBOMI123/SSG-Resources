"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useCart } from "./cart";

export function CartLink() {
  const { count, ready, addedAt } = useCart();
  const [bump, setBump] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!addedAt) return;
    setBump(true);
    const timer = window.setTimeout(() => setBump(false), 360);
    return () => window.clearTimeout(timer);
  }, [addedAt]);

  const label = ready && count > 0 ? `Your order, ${count} ${count === 1 ? "item" : "items"}` : "Your order";

  return (
    <Link href="/cart" className="s-cart-link" aria-label={label}>
      <span aria-hidden="true">Order</span>
      <span className="s-cart-count" data-bump={bump} aria-hidden="true">
        {ready ? count : 0}
      </span>
    </Link>
  );
}

export function CategoryNav({ categories }: { categories: { slug: string; name: string }[] }) {
  const pathname = usePathname();
  const links = [
    { href: "/products", label: "All products" },
    ...categories.map((category) => ({ href: `/categories/${category.slug}`, label: category.name })),
    { href: "/delivery", label: "Delivery and payment" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="s-catnav" aria-label="Shop">
      <div className="s-wrap">
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
