import { CATEGORIES, FALLBACK_CATEGORY, PRODUCT_CONTENT, type Category, type ProductKind } from "@/content/catalog";

/*
 * The storefront reads only src/content/catalog.ts, never the database: it is a
 * catalogue with quotes, not a shop, so it keeps working whatever the admin side
 * is doing. To add, rename or retire a product, edit PRODUCT_CONTENT.
 */

export interface StoreProduct {
  slug: string;
  sku: string;
  name: string;
  summary: string;
  category: Category;
  kind: ProductKind;
  thicknessMm?: number;
  unit: string | null;
  uses: string[];
  specs: { label: string; value: string }[];
  image?: { src: string; alt: string };
}

export interface CategorySummary extends Category {
  productCount: number;
}

function categoryFor(slug: string): Category {
  return (
    CATEGORIES.find((category) => category.slug === slug) ??
    CATEGORIES.find((category) => category.slug === FALLBACK_CATEGORY)!
  );
}

const PRODUCTS: StoreProduct[] = Object.entries(PRODUCT_CONTENT)
  .map(([sku, content]) => ({
    slug: content.slug,
    sku,
    name: content.displayName,
    summary: content.summary,
    category: categoryFor(content.category),
    kind: content.kind,
    thicknessMm: content.thicknessMm,
    unit: content.unit ?? null,
    uses: content.uses,
    specs: content.specs,
    image: content.image,
  }))
  .sort((a, b) => {
    const categoryIndex = (product: StoreProduct) =>
      CATEGORIES.findIndex((category) => category.slug === product.category.slug);
    return (
      categoryIndex(a) - categoryIndex(b) ||
      (a.thicknessMm ?? 0) - (b.thicknessMm ?? 0) ||
      a.name.localeCompare(b.name)
    );
  });

export async function listStoreProducts(options: { query?: string; category?: string } = {}) {
  let result = PRODUCTS;
  const term = options.query?.trim().toLowerCase();
  if (term) {
    result = result.filter((product) =>
      [product.name, product.sku, product.summary, product.category.name, ...product.uses].some((field) =>
        field.toLowerCase().includes(term),
      ),
    );
  }
  if (options.category) {
    result = result.filter((product) => product.category.slug === options.category);
  }
  return result;
}

export async function getStoreProduct(slug: string): Promise<StoreProduct | null> {
  return PRODUCTS.find((product) => product.slug === slug) ?? null;
}

/** Categories that have at least one active product, in catalogue order. */
export async function listCategorySummaries(products?: StoreProduct[]): Promise<CategorySummary[]> {
  const all = products ?? (await listStoreProducts());
  return CATEGORIES.map((category) => ({
    ...category,
    productCount: all.filter((product) => product.category.slug === category.slug).length,
  })).filter((category) => category.productCount > 0);
}
