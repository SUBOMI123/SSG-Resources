import type { DrawingKind } from "@/content/catalog";

interface ProductDrawingProps {
  kind: DrawingKind;
  /** Unique within the page; used for SVG pattern ids. */
  id: string;
  thicknessMm?: number;
  /** Short text printed on the wrapper band, e.g. "3 mm". */
  band?: string;
  title: string;
}

/**
 * Product drawings: a roll seen end-on with its wound layers drawn to thickness,
 * a mineral-finish roll with granule stipple, or a tin. Used until real photos exist.
 */
export function ProductDrawing({ kind, id, thicknessMm, band, title }: ProductDrawingProps) {
  const patternId = `granules-${id}`;

  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={title} preserveAspectRatio="xMidYMid meet">
      <title>{title}</title>
      <defs>
        <pattern id={patternId} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" style={{ fill: "var(--mat-granule)" }} />
          <circle cx="3" cy="3" r="1.6" style={{ fill: "var(--mat-granule-2)" }} />
          <circle cx="9" cy="7" r="1.3" style={{ fill: "var(--bitumen)" }} />
          <circle cx="5" cy="10" r="1" style={{ fill: "var(--mat-granule-2)" }} />
          <circle cx="10" cy="1.5" r="0.9" style={{ fill: "var(--slab)" }} />
        </pattern>
      </defs>

      <ellipse cx="220" cy="246" rx="150" ry="10" style={{ fill: "var(--line)" }} />

      {kind === "membrane" || kind === "mineral" ? (
        <Roll kind={kind} patternId={patternId} thicknessMm={thicknessMm} band={band} />
      ) : kind === "tin" ? (
        <Tin band={band} />
      ) : (
        <Sack band={band} />
      )}
    </svg>
  );
}

function Roll({
  kind,
  patternId,
  thicknessMm,
  band,
}: {
  kind: "membrane" | "mineral";
  patternId: string;
  thicknessMm?: number;
  band?: string;
}) {
  const cx = 130;
  const cy = 160;
  const rx = 52;
  const ry = 82;
  const coreRy = 20;
  const coreRx = coreRy * (rx / ry);
  // Wound layers: thicker membrane, fewer and heavier rings.
  const thickness = thicknessMm ?? 3;
  const ringCount = Math.max(3, Math.round(22 / thickness));
  const rings = Array.from({ length: ringCount }, (_, index) => {
    const t = (index + 1) / (ringCount + 1);
    return { ry: coreRy + (ry - coreRy) * t, rx: coreRx + (rx - coreRx) * t };
  });
  const bodyFill = kind === "mineral" ? `url(#${patternId})` : "var(--bitumen)";

  return (
    <g>
      {/* Body */}
      <path
        d={`M ${cx} ${cy - ry} H 330 A ${rx} ${ry} 0 0 1 330 ${cy + ry} H ${cx} Z`}
        style={{ fill: bodyFill }}
      />
      <path
        d={`M ${cx} ${cy - ry + 10} H 334`}
        style={{ stroke: "var(--slab)", strokeOpacity: 0.28, strokeWidth: 3, fill: "none" }}
      />

      {/* Wrapper band */}
      <g>
        <path
          d={`M 236 ${cy - ry} H 292 V ${cy + ry} H 236 Z`}
          style={{ fill: "var(--mat-wrapper)" }}
        />
        <path
          d={`M 236 ${cy - ry} V ${cy + ry} M 292 ${cy - ry} V ${cy + ry}`}
          style={{ stroke: "var(--line-strong)", strokeWidth: 1.5 }}
        />
        {band ? (
          <text
            x="264"
            y={cy}
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`rotate(-90 264 ${cy})`}
            style={{
              fill: "var(--bitumen)",
              fontFamily: "var(--font)",
              fontStretch: "62%",
              fontWeight: 760,
              fontSize: 30,
            }}
          >
            {band}
          </text>
        ) : null}
      </g>

      {/* End face */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} style={{ fill: "var(--bitumen)" }} />
      {kind === "mineral" ? (
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx - 2}
          ry={ry - 2}
          style={{ fill: "none", stroke: "var(--mat-granule-2)", strokeWidth: 4 }}
        />
      ) : null}
      {rings.map((ring) => (
        <ellipse
          key={ring.ry}
          cx={cx}
          cy={cy}
          rx={ring.rx}
          ry={ring.ry}
          style={{
            fill: "none",
            stroke: "var(--mat-ring)",
            strokeWidth: Math.max(1, thickness * 0.75),
          }}
        />
      ))}
      <ellipse cx={cx} cy={cy} rx={coreRx} ry={coreRy} style={{ fill: "var(--mat-concrete)" }} />
      <ellipse cx={cx} cy={cy} rx={coreRx * 0.55} ry={coreRy * 0.55} style={{ fill: "var(--concrete)" }} />
    </g>
  );
}

function Tin({ band }: { band?: string }) {
  return (
    <g>
      <path d="M 140 80 V 228 A 72 16 0 0 0 284 228 V 80 Z" style={{ fill: "var(--mat-tin)" }} />
      <path d="M 140 118 H 284 V 196 H 140 Z" style={{ fill: "var(--mat-wrapper)" }} />
      <path d="M 140 118 H 284 M 140 196 H 284" style={{ stroke: "var(--line-strong)", strokeWidth: 1.5 }} />
      <ellipse cx="212" cy="80" rx="72" ry="16" style={{ fill: "var(--mat-tin-top)" }} />
      <ellipse cx="212" cy="80" rx="58" ry="12" style={{ fill: "none", stroke: "var(--mat-tin)", strokeWidth: 3 }} />
      <path
        d="M 150 82 C 150 40, 274 40, 274 82"
        style={{ fill: "none", stroke: "var(--bitumen)", strokeWidth: 3 }}
      />
      <path d="M 210 196 V 214 Q 210 222 204 222" style={{ fill: "none", stroke: "var(--mat-primer)", strokeWidth: 6, strokeLinecap: "round" }} />
      {band ? (
        <text
          x="212"
          y="158"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{
            fill: "var(--bitumen)",
            fontFamily: "var(--font)",
            fontStretch: "62%",
            fontWeight: 760,
            fontSize: 34,
          }}
        >
          {band}
        </text>
      ) : null}
    </g>
  );
}

function Sack({ band }: { band?: string }) {
  return (
    <g>
      <path
        d="M 120 84 Q 212 64 304 84 L 316 226 Q 212 246 108 226 Z"
        style={{ fill: "var(--mat-wrapper)", stroke: "var(--line-strong)", strokeWidth: 2 }}
      />
      <path d="M 124 96 Q 212 78 300 96" style={{ fill: "none", stroke: "var(--line-strong)", strokeWidth: 2 }} />
      {band ? (
        <text
          x="212"
          y="162"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{
            fill: "var(--bitumen)",
            fontFamily: "var(--font)",
            fontStretch: "62%",
            fontWeight: 760,
            fontSize: 30,
          }}
        >
          {band}
        </text>
      ) : null}
    </g>
  );
}
