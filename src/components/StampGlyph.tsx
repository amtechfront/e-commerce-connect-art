import type { ReactNode } from "react";

const TAU = Math.PI * 2;

function spiral(turns: number, rMax: number, offset = 0, steps = 70): string {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = offset + t * turns * TAU;
    d += `${i ? "L" : "M"}${(50 + t * rMax * Math.cos(a)).toFixed(1)} ${(50 + t * rMax * Math.sin(a)).toFixed(1)} `;
  }
  return d;
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const GLYPHS: Record<string, ReactNode> = {
  nebulosa: (
    <>
      <circle cx="50" cy="50" r="16" />
      <ellipse cx="50" cy="50" rx="34" ry="8" transform="rotate(-20 50 50)" />
      <circle cx="50" cy="50" r="42" strokeDasharray="1 6" opacity=".6" />
      <circle cx="82" cy="24" r="3" fill="currentColor" />
    </>
  ),
  "olho-cosmico": (
    <>
      <path d="M50 16L86 80H14Z" />
      <path d="M50 8V2M32 14L28 8M68 14L72 8" />
      <path d="M30 62Q50 46 70 62Q50 78 30 62Z" />
      <circle cx="50" cy="62" r="6" fill="currentColor" />
    </>
  ),
  "onda-fractal": (
    <>
      <path d="M8 34Q22 18 36 34T64 34T92 34" />
      <path d="M8 50Q22 34 36 50T64 50T92 50" opacity=".7" />
      <path d="M8 66Q22 50 36 66T64 66T92 66" opacity=".45" />
    </>
  ),
  "girassol-acido": (
    <>
      {range(12).map((i) => (
        <ellipse key={i} cx="50" cy="26" rx="5" ry="14" transform={`rotate(${i * 30} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="8" fill="currentColor" />
    </>
  ),
  "mandala-orbital": (
    <>
      <circle cx="50" cy="50" r="12" />
      <circle cx="50" cy="50" r="25" strokeDasharray="2 5" />
      <circle cx="50" cy="50" r="38" />
      {range(12).map((i) => (
        <circle key={i} cx="50" cy="12" r="2.6" fill="currentColor" transform={`rotate(${i * 30} 50 50)`} />
      ))}
      {range(3).map((i) => (
        <path key={i} d="M50 26V74" opacity=".6" transform={`rotate(${i * 60} 50 50)`} />
      ))}
    </>
  ),
  "espiral-cromatica": (
    <>
      <path d={spiral(3, 42)} />
      <circle cx="50" cy="50" r="3.5" fill="currentColor" />
    </>
  ),
  "buraco-negro": (
    <>
      <circle cx="50" cy="50" r="14" fill="currentColor" />
      <ellipse cx="50" cy="50" rx="38" ry="10" transform="rotate(-15 50 50)" />
      <ellipse cx="50" cy="50" rx="30" ry="6" transform="rotate(-15 50 50)" opacity=".5" />
    </>
  ),
  "galaxia-espiral": (
    <>
      <path d={spiral(1.2, 42)} />
      <path d={spiral(1.2, 42, Math.PI)} />
      <circle cx="50" cy="50" r="4" fill="currentColor" />
    </>
  ),
  "portal-dimensional": (
    <>
      <circle cx="50" cy="50" r="36" />
      <circle cx="50" cy="50" r="26" opacity=".7" />
      <circle cx="50" cy="50" r="16" opacity=".5" />
      <circle cx="50" cy="50" r="5" fill="currentColor" />
      <path d="M50 4V14M50 86V96M4 50H14M86 50H96" />
    </>
  ),
  "nebulosa-orion": (
    <>
      <circle cx="50" cy="50" r="40" strokeDasharray="1 6" opacity=".6" />
      <path d="M34 22L36 58M66 80L64 42M34 22L64 42M36 58L66 80" opacity=".4" />
      <circle cx="36" cy="58" r="4" fill="currentColor" />
      <circle cx="50" cy="50" r="4" fill="currentColor" />
      <circle cx="64" cy="42" r="4" fill="currentColor" />
      <circle cx="34" cy="22" r="5" />
      <circle cx="66" cy="80" r="5" />
    </>
  ),
  singularidade: (
    <>
      <circle cx="50" cy="50" r="5" fill="currentColor" />
      <circle cx="50" cy="50" r="14" />
      <circle cx="50" cy="50" r="27" strokeDasharray="2 5" />
      {range(8).map((i) => (
        <path key={i} d="M50 6V18" transform={`rotate(${i * 45} 50 50)`} />
      ))}
    </>
  ),
  "warp-speed": (
    <>
      {range(16).map((i) => (
        <path key={i} d={i % 2 ? "M50 34V8" : "M50 34V20"} transform={`rotate(${i * 22.5} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="4" fill="currentColor" />
    </>
  ),
};

/** Chaves dos desenhos disponíveis (o painel usa para escolher o desenho de uma estampa). */
export const GLYPH_KEYS = Object.keys(GLYPHS);

/** Desenho da estampa dentro de um quadro 100x100. Usa a cor atual (currentColor). */
export function StampGlyph({ id }: { id: string }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {GLYPHS[id] ?? null}
    </g>
  );
}
