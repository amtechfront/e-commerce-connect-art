import { useId } from "react";
import { StampGlyph } from "@/components/StampGlyph";
import { SHIRT_COLORS } from "@/data/customize";
import { getStampById } from "@/data/stamps";
import type { ShirtColor } from "@/types";

const TEE = "M72 12L22 42L40 82L58 72L58 206H142V72L160 82L178 42L128 12Q100 30 72 12Z";

interface ShirtPreviewProps {
  color: ShirtColor;
  stampId: string | null;
  view?: "front" | "back";
  /** Texto lido por leitores de tela */
  label?: string;
  className?: string;
}

export function ShirtPreview({ color, stampId, view = "front", label, className }: ShirtPreviewProps) {
  const shade = useId();
  const c = SHIRT_COLORS[color];
  const stamp = stampId ? getStampById(stampId) : undefined;
  const ink = stamp ? (c.light ? stamp.inkLight : stamp.ink) : "#4df3ff";
  const edge = c.light ? "#8a96a5" : "#4df3ff";
  const collar = view === "back" ? "M76 13Q100 20 124 13" : "M76 13Q100 38 124 13";
  const cy = view === "back" ? 72 : 80;

  return (
    <svg
      viewBox="0 0 200 220"
      role="img"
      aria-label={label ?? `Camiseta ${c.label.toLowerCase()}${stamp ? ` com a estampa ${stamp.name}` : ""}`}
      className={className}
      style={{ filter: `drop-shadow(0 0 14px ${edge}55)` }}
    >
      <defs>
        <linearGradient id={shade} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".55" stopOpacity="0" />
          <stop offset="1" stopOpacity=".28" />
        </linearGradient>
      </defs>
      <path d={TEE} fill={c.hex} stroke={edge} strokeOpacity=".6" strokeWidth="1.5" strokeLinejoin="round" />
      <path d={TEE} fill={`url(#${shade})`} />
      <path d={collar} fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="5" />
      {stamp && (
        <g
          transform={`translate(64 ${cy}) scale(0.72)`}
          style={{ color: ink, filter: `drop-shadow(0 0 3px ${ink})` }}
        >
          <StampGlyph id={stamp.id} />
        </g>
      )}
    </svg>
  );
}
