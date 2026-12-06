import { ImageResponse } from "next/og";

import { site } from "@/content/site";
import { formatNaira, formatUnit, STOCK_LABEL } from "@/lib/format";
import { OG, ogFonts } from "@/lib/og/fonts";
import { getStoreProduct } from "@/lib/storefront";

export const runtime = "nodejs";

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
  const isRoll = product?.drawing === "membrane" || product?.drawing === "mineral";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: OG.concrete,
          color: OG.bitumen,
          fontFamily: "Archivo Narrow",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>{site.name}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 0.95, maxWidth: 640 }}>{name}</div>
            {product ? (
              <div style={{ display: "flex", alignItems: "baseline", marginTop: 32, gap: 16 }}>
                <div style={{ display: "flex", fontSize: 64, fontWeight: 700 }}>{formatNaira(product.price)}</div>
                <div style={{ display: "flex", fontSize: 32, fontWeight: 500, color: OG.steel }}>
                  {formatUnit(product.unit)}
                </div>
              </div>
            ) : null}
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: OG.steel }}>
            {product ? `${STOCK_LABEL[product.stock]}. Order on WhatsApp.` : "Order on WhatsApp."}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 420 }}>
          {isRoll ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 300,
                height: 420,
                borderRadius: "50%",
                background: product?.drawing === "mineral" ? OG.granule : OG.bitumen,
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 220,
                  height: 320,
                  borderRadius: "50%",
                  border: `${Math.max(2, (product?.thicknessMm ?? 3) * 3)}px solid ${OG.ring}`,
                  background: OG.bitumen,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: 70,
                    height: 100,
                    borderRadius: "50%",
                    background: OG.line,
                  }}
                />
              </div>
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 300,
                height: 360,
                borderRadius: 16,
                background: OG.slab,
                border: `4px solid ${OG.line}`,
                fontSize: 56,
                fontWeight: 700,
              }}
            >
              {product?.drawing === "tin" ? "Primer" : name.split(" ")[0]}
            </div>
          )}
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
