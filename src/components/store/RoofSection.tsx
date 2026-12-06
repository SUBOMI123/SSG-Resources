import Link from "next/link";

import { formatNaira } from "@/lib/format";

export interface RoofLayerLabel {
  layer: "cap" | "membrane" | "primer" | "slab";
  name: string;
  detail: string;
  href?: string;
}

interface RoofSectionProps {
  labels: RoofLayerLabel[];
}

// The artwork is cropped to this viewBox: x 0-1000, y 20-460.
const VIEW_Y = 20;
const VIEW_H = 440;

// Where each label sits and the y of the layer it points at, in drawing units.
const POSITION: Record<RoofLayerLabel["layer"], { labelY: number; layerY: number; swatch: string }> = {
  cap: { labelY: 110, layerY: 248, swatch: "var(--mat-granule)" },
  membrane: { labelY: 205, layerY: 278, swatch: "var(--bitumen)" },
  primer: { labelY: 300, layerY: 296, swatch: "var(--mat-primer)" },
  slab: { labelY: 395, layerY: 372, swatch: "var(--mat-concrete)" },
};

/**
 * The home page's signature drawing: a section through a flat roof at the parapet,
 * each waterproofing layer linked to the category that supplies it.
 */
export function RoofSection({ labels }: RoofSectionProps) {
  return (
    <figure className="s-roof" aria-labelledby="roof-caption">
      <div className="s-roof-art">
        <div className="s-roof-svg">
        <svg viewBox={`0 ${VIEW_Y} 1000 ${VIEW_H}`} aria-hidden="true" focusable="false">
          <defs>
            <pattern id="roof-aggregate" width="28" height="28" patternUnits="userSpaceOnUse">
              <rect width="28" height="28" style={{ fill: "var(--mat-concrete)" }} />
              <circle cx="5" cy="6" r="2.2" style={{ fill: "var(--mat-aggregate)" }} />
              <circle cx="19" cy="11" r="1.4" style={{ fill: "var(--mat-aggregate)" }} />
              <path d="M 11 20 l 4 -2 l 2 4 z" style={{ fill: "var(--mat-aggregate)" }} />
              <circle cx="24" cy="24" r="1.1" style={{ fill: "var(--mat-aggregate)" }} />
            </pattern>
            <pattern id="roof-granules" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" style={{ fill: "var(--mat-granule)" }} />
              <circle cx="2.5" cy="2.5" r="1.4" style={{ fill: "var(--mat-granule-2)" }} />
              <circle cx="7.5" cy="6" r="1.2" style={{ fill: "var(--bitumen)" }} />
              <circle cx="4" cy="8.5" r="0.9" style={{ fill: "var(--mat-granule-2)" }} />
            </pattern>
          </defs>

          {/* Rain, the reason for all of it */}
          <g style={{ stroke: "var(--line-strong)", strokeWidth: 2, strokeLinecap: "round" }}>
            <path d="M 300 70 l -10 26" />
            <path d="M 372 40 l -10 26" />
            <path d="M 440 96 l -10 26" />
            <path d="M 508 54 l -10 26" />
            <path d="M 250 140 l -10 26" />
            <path d="M 470 168 l -10 26" />
          </g>

          {/* Concrete: slab and parapet, cut at the right with a break line */}
          <g className="s-layer s-layer-slab">
            <path
              d="M 20 60 H 96 V 300 H 520 L 532 330 L 510 360 L 532 400 L 520 440 H 20 Z"
              style={{ fill: "url(#roof-aggregate)" }}
            />
            <path
              d="M 20 60 H 96 V 300 H 520 L 532 330 L 510 360 L 532 400 L 520 440 H 20 Z"
              style={{ fill: "none", stroke: "var(--bitumen)", strokeWidth: 2 }}
            />
            <path d="M 14 60 H 104" style={{ stroke: "var(--bitumen)", strokeWidth: 4 }} />
          </g>

          {/* Primer: brushed onto the slab and up the parapet */}
          <path
            className="s-layer s-layer-primer"
            d="M 96 120 H 104 V 292 H 524 V 300 H 96 Z"
            style={{ fill: "var(--mat-primer)" }}
          />

          {/* Membrane, turned up the parapet */}
          <path
            className="s-layer s-layer-membrane"
            d="M 104 128 H 128 V 264 H 528 V 292 H 104 Z"
            style={{ fill: "var(--bitumen)" }}
          />

          {/* Mineral-finish cap, turned up and held with a fixing bar */}
          <g className="s-layer s-layer-cap">
            <path d="M 128 136 H 156 V 232 H 532 V 264 H 128 Z" style={{ fill: "url(#roof-granules)" }} />
            <path d="M 128 136 H 156 V 232 H 532" style={{ fill: "none", stroke: "var(--bitumen)", strokeWidth: 1.5 }} />
            <path d="M 100 122 H 162" style={{ stroke: "var(--steel)", strokeWidth: 6, strokeLinecap: "round" }} />
          </g>

          {/* Leader lines to the labels */}
          <g className="s-leaders" style={{ fill: "none", stroke: "var(--bitumen)", strokeWidth: 1.5 }}>
            {labels.map((label) => {
              const position = POSITION[label.layer];
              const labelY = position.labelY;
              return (
                <g key={label.layer}>
                  <circle cx="470" cy={position.layerY} r="4" style={{ fill: "var(--bitumen)", stroke: "none" }} />
                  <polyline points={`470,${position.layerY} 570,${position.layerY} 604,${labelY}`} />
                </g>
              );
            })}
          </g>
        </svg>
        </div>

        <ul className="s-roof-labels">
          {labels.map((label) => (
            <li key={label.layer} style={{ top: `${((POSITION[label.layer].labelY - VIEW_Y) / VIEW_H) * 100}%` }}>
              <span className="s-roof-swatch" style={{ background: POSITION[label.layer].swatch }} aria-hidden="true" />
              {label.href ? (
                <Link href={label.href}>
                  <strong>{label.name}</strong>
                  <span>{label.detail}</span>
                </Link>
              ) : (
                <div className="s-roof-label-static">
                  <strong>{label.name}</strong>
                  <span>{label.detail}</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
      <figcaption id="roof-caption" className="s-roof-caption">
        Section through a flat roof at the parapet, not to scale. Layers from the top: mineral-finish
        roll, membrane, primer, then your concrete slab.
      </figcaption>
    </figure>
  );
}

export function fromPriceDetail(fromPrice: number | null, fallback: string): string {
  return fromPrice === null ? fallback : `From ${formatNaira(fromPrice)}`;
}
