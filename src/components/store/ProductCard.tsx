import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { StoreProduct } from "@/lib/storefront";

/** The photo for a product, or its name set large when there's no photo yet. */
export function ProductImage({
  product,
  sizes,
  priority = false,
}: {
  product: Pick<StoreProduct, "name" | "image" | "thicknessMm" | "category">;
  sizes: string;
  priority?: boolean;
}) {
  if (product.image) {
    return (
      <Image
        src={product.image.src}
        alt={product.image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={product.image.src.includes("/products/") ? "s-cover is-product" : "s-cover"}
      />
    );
  }
  return (
    <div className="s-noimage" aria-hidden="true">
      <span>{product.category.name}</span>
    </div>
  );
}

export function ProductCard({ product, priority = false }: { product: StoreProduct; priority?: boolean }) {
  return (
    <article className="s-pcard">
      <Link href={`/products/${product.slug}`} className="s-pcard-link">
        <div className="s-pcard-media">
          <ProductImage product={product} sizes="(max-width: 700px) 85vw, 360px" priority={priority} />
          {product.thicknessMm ? <span className="s-pcard-badge">{product.thicknessMm} mm</span> : null}
        </div>
        <div className="s-pcard-body">
          <p className="s-pcard-cat">{product.category.name}</p>
          <h3 className="s-pcard-name">{product.name}</h3>
          <p className="s-pcard-text">{product.summary}</p>
          {product.uses.length ? (
            <ul className="s-chips s-chips-sm" aria-label="Used for">
              {product.uses.slice(0, 3).map((use) => (
                <li key={use}>{use}</li>
              ))}
            </ul>
          ) : null}
          <span className="s-pcard-more">
            Specs & trade quote
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
