import { ImageResponse } from "next/og";

import { site } from "@/content/site";
import { OG, ogFonts } from "@/lib/og/fonts";
import { getStoreProduct, listStoreProducts } from "@/lib/storefront";

export const runtime = "nodejs";
// Rendered at build time: the font files it reads aren't shipped to the server at runtime.
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listStoreProducts()).map((product) => ({ slug: product.slug }));
}

const size = { width: 1200, height: 630 };

/**
 * Social preview for a product, at a stable URL so product metadata and
 * structured data can point at it: /og/products/[slug].
 */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getStoreProduct(slug);
  const fonts = await ogFonts();
  const name = product?.name ?? site.name;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: OG.ink,
          color: OG.paper,
          fontFamily: "Archivo Narrow",
          padding: 72,
          borderBottom: `24px solid ${OG.signal}`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, fontWeight: 700 }}>
          <div style={{ display: "flex" }}>{site.name.toUpperCase()}</div>
          <div style={{ display: "flex", color: OG.signal }}>WHOLESALE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: OG.muted, marginBottom: 20 }}>
            {product?.category.name ?? "Waterproofing materials"}
          </div>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, lineHeight: 0.95, maxWidth: 1000 }}>
            {name.toUpperCase()}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 32, fontWeight: 500, color: OG.muted }}>
          {product?.summary ?? "Trade quotes for contractors, developers and stores."}
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" },
    },
  );
}
