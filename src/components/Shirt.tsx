import type { ReactNode } from "react";
import type { ArtKey } from "@/types";

const TEE = "M72 12L22 42L40 82L58 72L58 206H142V72L160 82L178 42L128 12Q100 30 72 12Z";

const ART: Record<ArtKey, (ink: string) => ReactNode> = {
  head: (ink) => (
    <>
      <circle cx="100" cy="118" r="58" strokeDasharray="1 5" />
      <path d="M100 70C128 70 140 96 134 124C130 146 114 164 100 168C86 164 70 146 66 124C60 96 72 70 100 70Z" />
      <path d="M72 108C84 106 94 116 96 130C82 132 70 122 72 108ZM128 108C116 106 106 116 104 130C118 132 130 122 128 108Z" fill={ink} />
      <path d="M97 142v3M103 142v3M92 155Q100 158 108 155" />
    </>
  ),
  planet: () => (
    <>
      <circle cx="100" cy="116" r="62" strokeDasharray="1 5" />
      <circle cx="100" cy="116" r="30" />
      <circle cx="90" cy="108" r="5" />
      <circle cx="112" cy="126" r="7" />
      <ellipse cx="100" cy="116" rx="56" ry="13" transform="rotate(-20 100 116)" />
    </>
  ),
  eye: (ink) => (
    <>
      <path d="M100 66L146 154H54Z" />
      <path d="M100 54V42M82 59L75 48M118 59L125 48M64 66L54 58M136 66L146 58" />
      <path d="M78 132Q100 108 122 132Q100 154 78 132Z" />
      <circle cx="100" cy="132" r="8" fill={ink} />
      <path d="M40 164H160" strokeDasharray="1 5" />
    </>
  ),
  signal: (ink) => (
    <>
      <path d="M84 138Q100 122 116 138M72 128Q100 100 128 128M60 118Q100 78 140 118M48 108Q100 56 152 108" />
      <path d="M100 150V176M86 176H114" />
      <circle cx="100" cy="150" r="5" fill={ink} />
    </>
  ),
  ufo: (ink) => (
    <>
      <ellipse cx="100" cy="92" rx="42" ry="10" fill={ink} fillOpacity=".35" />
      <path d="M78 88Q100 58 122 88" />
      <path d="M76 102L52 172M88 103L80 172M100 103V172M112 103L120 172M124 102L148 172" />
      <path d="M46 174H154" />
    </>
  ),
  stars: (ink) => (
    <>
      <path d="M60 152L82 102L112 130L142 78" />
      <circle cx="60" cy="152" r="6" fill={ink} />
      <circle cx="82" cy="102" r="5" />
      <circle cx="112" cy="130" r="7" />
      <circle cx="142" cy="78" r="9" fill={ink} />
      <circle cx="142" cy="78" r="15" />
    </>
  ),
  bloom: (ink) => (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="100" cy="92" rx="6" ry="22" transform={`rotate(${i * 30} 100 118)`} />
      ))}
      <circle cx="100" cy="118" r="12" fill={ink} />
      <circle cx="100" cy="118" r="60" strokeDasharray="1 5" />
    </>
  ),
};

export function ArtGlyph({ art, ink }: { art: ArtKey; ink: string }) {
  return <>{ART[art](ink)}</>;
}

interface ShirtProps {
  art: ArtKey | null;
  base: string;
  ink: string;
  outline?: string;
  view?: "front" | "back";
  scale?: number;
  className?: string;
}

export function Shirt({ art, base, ink, outline, view = "front", scale = 0.62, className }: ShirtProps) {
  const edge = outline ?? ink;
  const collar = view === "back" ? "M76 13Q100 20 124 13" : "M76 13Q100 38 124 13";
  return (
    <svg
      viewBox="0 0 200 220"
      role="img"
      aria-label="Camiseta com estampa alienígena"
      className={className}
      style={{ filter: `drop-shadow(0 0 14px ${edge}66)` }}
    >
      <path d={TEE} fill={base} stroke={edge} strokeOpacity=".55" strokeWidth="1.5" strokeLinejoin="round" />
      <path d={collar} fill="none" stroke="#000" strokeOpacity=".5" strokeWidth="5" />
      {art && (
        <g
          transform={`translate(100 ${view === "back" ? 122 : 130}) scale(${scale}) translate(-100 -118)`}
          fill="none"
          stroke={ink}
          strokeWidth={1.9 / scale}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: `drop-shadow(0 0 3px ${ink})` }}
        >
          {ART[art](ink)}
        </g>
      )}
    </svg>
  );
}
