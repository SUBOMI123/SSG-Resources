import { readFile } from "node:fs/promises";
import path from "node:path";

const dir = path.join(process.cwd(), "node_modules/@fontsource/archivo-narrow/files");

/** Static Archivo Narrow for social images; the image renderer can't read variable or woff2 fonts. */
export async function ogFonts() {
  const load = (file: string) => readFile(path.join(dir, file));
  const [latin700, ext700, latin500, ext500] = await Promise.all([
    load("archivo-narrow-latin-700-normal.woff"),
    load("archivo-narrow-latin-ext-700-normal.woff"),
    load("archivo-narrow-latin-500-normal.woff"),
    load("archivo-narrow-latin-ext-500-normal.woff"),
  ]);
  // Archivo Narrow lacks the Naira sign; full-width Archivo supplies it as a fallback.
  const naira = await readFile(
    path.join(process.cwd(), "node_modules/@fontsource/archivo/files/archivo-latin-ext-700-normal.woff"),
  );
  return [
    { name: "Archivo Narrow", data: latin700, weight: 700 as const, style: "normal" as const },
    { name: "Archivo Narrow", data: ext700, weight: 700 as const, style: "normal" as const },
    { name: "Archivo Narrow", data: latin500, weight: 500 as const, style: "normal" as const },
    { name: "Archivo Narrow", data: ext500, weight: 500 as const, style: "normal" as const },
    { name: "Archivo", data: naira, weight: 700 as const, style: "normal" as const },
  ];
}

/** Palette for social images (CSS variables don't exist there). Mirrors store.css tokens. */
export const OG = {
  concrete: "#E2E1DC",
  slab: "#F6F6F3",
  bitumen: "#201E1B",
  steel: "#55565A",
  ring: "#4A4640",
  granule: "#6F7A64",
  primer: "#5A3B22",
  line: "#C4C2BA",
};
