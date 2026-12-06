import {
  CATEGORIES,
  FALLBACK_CATEGORY,
  PRODUCT_CONTENT,
  type Category,
  type DrawingKind,
} from "@/content/catalog";
import { prisma } from "@/lib/db";

export type StockStatus = "in" | "low" | "out";

/** At or below this many available units, buyers see "Only a few left". */
const LOW_STOCK_THRESHOLD = 10;

export interface StoreProduct {
  slug: string;
  sku: string;
  name: string;
  summary: string;
  category: Category;
  drawing: DrawingKind;
  thicknessMm?: number;
  unit: string | null;
  price: number;
  stock: StockStatus;
  specs: { label: string; value: string }[];
  image?: { src: string; width: number; height: number; alt: string };
  updatedAt: Date;
}

export interface CategorySummary extends Category {
  productCount: number;
  fromPrice: number | null;
}

export function toStockStatus(available: number): StockStatus {
  if (available <= 0) return "out";
  if (available <= LOW_STOCK_THRESHOLD) return "low";
  return "in";
}

const productSelect = {
  slug: true,
  sku: true,
  name: true,
  description: true,
  unit_price: true,
  available: true,
  updated_at: true,
} as const;

type ProductRow = {
  slug: string;
  sku: string;
  name: string;
  description: string | null;
  unit_price: number;
  available: number;
  updated_at: Date;
};

function categoryFor(slug: string): Category {
  return (
    CATEGORIES.find((category) => category.slug === slug) ??
    CATEGORIES.find((category) => category.slug === FALLBACK_CATEGORY)!
  );
}

function toStoreProduct(row: ProductRow): StoreProduct {
  const content = PRODUCT_CONTENT[row.sku];
  return {
    slug: row.slug,
    sku: row.sku,
    name: content?.displayName ?? row.name,
    summary: content?.summary ?? row.description ?? "",
    category: categoryFor(content?.category ?? FALLBACK_CATEGORY),
    drawing: content?.drawing ?? "generic",
    thicknessMm: content?.thicknessMm,
    unit: content?.unit ?? null,
    price: row.unit_price,
    stock: toStockStatus(row.available),
    specs: content?.specs ?? [],
    image: content?.image,
    updatedAt: row.updated_at,
  };
}

const stockOrder: Record<StockStatus, number> = { in: 0, low: 1, out: 2 };

function sortProducts(products: StoreProduct[]): StoreProduct[] {
  const categoryIndex = (product: StoreProduct) =>
    CATEGORIES.findIndex((category) => category.slug === product.category.slug);
  return [...products].sort(
    (a, b) =>
      stockOrder[a.stock] - stockOrder[b.stock] ||
      categoryIndex(a) - categoryIndex(b) ||
      (a.thicknessMm ?? 0) - (b.thicknessMm ?? 0) ||
      a.name.localeCompare(b.name),
  );
}

export async function listStoreProducts(options: { query?: string; category?: string } = {}) {
  // The catalogue is small enough to filter in memory, which lets search match the
  // buyer-facing names and categories that live in content as well as database fields.
  const rows = await prisma.product.findMany({ where: { is_active: true }, select: productSelect });
  let products = rows.map((row) => ({ row, product: toStoreProduct(row) }));

  const term = options.query?.trim().toLowerCase();
  if (term) {
    products = products.filter(({ row, product }) =>
      [row.name, row.sku, row.description ?? "", product.name, product.summary, product.category.name]
        .some((field) => field.toLowerCase().includes(term)),
    );
  }

  let result = products.map(({ product }) => product);
  if (options.category) {
    result = result.filter((product) => product.category.slug === options.category);
  }

  return sortProducts(result);
}

export async function getStoreProduct(slug: string): Promise<StoreProduct | null> {
  const row = await prisma.product.findFirst({
    where: { slug, is_active: true },
    select: productSelect,
  });
  return row ? toStoreProduct(row) : null;
}

/** Categories that have at least one active product, in catalogue order. */
export async function listCategorySummaries(products?: StoreProduct[]): Promise<CategorySummary[]> {
  const all = products ?? (await listStoreProducts());
  return CATEGORIES.map((category) => {
    const inCategory = all.filter((product) => product.category.slug === category.slug);
    const prices = inCategory.map((product) => product.price);
    return {
      ...category,
      productCount: inCategory.length,
      fromPrice: prices.length ? Math.min(...prices) : null,
    };
  }).filter((category) => category.productCount > 0);
}
