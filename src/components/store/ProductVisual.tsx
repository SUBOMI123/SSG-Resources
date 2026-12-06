import type { DrawingKind } from "@/content/catalog";

import { ProductDrawing } from "./ProductDrawing";

export interface ProductVisualInput {
  slug: string;
  name: string;
  drawing: DrawingKind;
  thicknessMm?: number;
  band?: string;
  image?: { src: string; width: number; height: number; alt: string };
}

/** Wrapper-band text for the drawing: "3 mm", "Mineral", "Primer". */
export function bandFor(product: { drawing: DrawingKind; thicknessMm?: number; name: string }): string {
  if (product.thicknessMm) return `${product.thicknessMm} mm`;
  if (product.drawing === "mineral") return "Mineral";
  if (product.drawing === "tin") return "Primer";
  return product.name.split(/\s+/)[0] ?? "";
}

export function ProductVisual({
  product,
  context,
  sizes = "(max-width: 767px) 100vw, 400px",
  priority = false,
}: {
  product: ProductVisualInput;
  context: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (product.image) {
    return (
      // Self-hosted photos in /public/products; plain img keeps the bundle small and works without the image optimiser.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={product.image.src}
        width={product.image.width}
        height={product.image.height}
        alt={product.image.alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
    );
  }

  return (
    <ProductDrawing
      kind={product.drawing}
      id={`${context}-${product.slug}`}
      thicknessMm={product.thicknessMm}
      band={product.band ?? bandFor(product)}
      title={`Drawing of ${product.name}`}
    />
  );
}
