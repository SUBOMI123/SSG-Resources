import { ImageResponse } from "next/og";

import { site } from "@/content/site";
import { OG, ogFonts } from "@/lib/og/fonts";

export const runtime = "nodejs";
export const alt = `${site.name}: waterproofing and construction materials`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: OG.concrete,
          color: OG.bitumen,
          fontFamily: "Archivo Narrow",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 0.95, maxWidth: 900 }}>
            Waterproofing and building materials, delivered to your site.
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 32, fontWeight: 500, color: OG.steel }}>
            Prices and stock online. Order on WhatsApp.
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
          <div style={{ display: "flex", height: 22, background: OG.granule }} />
          <div style={{ display: "flex", height: 18, background: OG.bitumen }} />
          <div style={{ display: "flex", height: 6, background: OG.primer }} />
          <div style={{ display: "flex", height: 34, background: OG.line }} />
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
