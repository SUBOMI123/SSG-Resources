import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/content/site";
import { OG, ogFonts } from "@/lib/og/fonts";

export const runtime = "nodejs";
export const alt = `${site.name}: wholesale waterproofing membranes in Nigeria`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(path.join(process.cwd(), "public/images/site/site-team.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: OG.ink }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={1200} height={746} style={{ position: "absolute", top: -60, left: 0, opacity: 0.45 }} />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: 72,
            color: OG.paper,
            fontFamily: "Archivo Narrow",
          }}
        >
          <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>{site.name.toUpperCase()}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 110, fontWeight: 700, lineHeight: 0.92 }}>
            <div style={{ display: "flex" }}>WATERPROOFING</div>
            <div style={{ display: "flex", color: OG.signal }}>BY THE PALLET.</div>
          </div>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 500 }}>
            Membranes, cap rolls and primer for contractors and developers across Nigeria.
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
