import Link from "next/link";

import { formatNaira, formatUnit, STOCK_LABEL } from "@/lib/format";
import type { StoreProduct } from "@/lib/storefront";

import { QuickAdd } from "./QuickAdd";
import { bandFor, ProductVisual } from "./ProductVisual";

export function StockStatus({ stock }: { stock: StoreProduct["stock"] }) {
  return (
    <p className="s-stock" data-stock={stock}>
      {STOCK_LABEL[stock]}
    </p>
  );
}

export function ProductShelf({
  products,
  context,
  headingLevel = 3,
  showCategory = true,
}: {
  products: StoreProduct[];
  context: string;
  headingLevel?: 2 | 3;
  showCategory?: boolean;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <ul className="s-shelf">
      {products.map((product) => (
        <li key={product.slug} className="s-item s-item-stretch">
          <div className="s-item-art">
            <ProductVisual product={product} context={context} />
          </div>
          {showCategory ? <p className="s-item-cat">{product.category.name}</p> : null}
          <Heading className="s-h3">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </Heading>
          <StockStatus stock={product.stock} />
          <div className="s-item-foot">
            <p className="s-price">
              {formatNaira(product.price)}
              <small>{formatUnit(product.unit)}</small>
            </p>
            <div className="s-item-buy">
              <QuickAdd
                disabled={product.stock === "out"}
                product={{
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  unit: product.unit,
                  drawing: product.drawing,
                  thicknessMm: product.thicknessMm,
                  band: bandFor(product),
                  image: product.image,
                }}
              />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
