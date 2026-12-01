// SVGs simples de exemplo para estampas psicodélicas / sci-fi.
// TODO: substituir por arquivos reais em public/stamps/ quando houver painel admin.
export const STAMP_SVGS: Record<string, string> = {
  nebulosa: `
    <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" stroke-width="4" strokeDasharray="8 4"/>
    <circle cx="50" cy="50" r="10" fill="currentColor" opacity=".6"/>
    <path d="M30 30 Q50 10 70 30" fill="none" stroke="currentColor" stroke-width="3" opacity=".5"/>
  `,
  "olho-cosmico": `
    <ellipse cx="50" cy="50" rx="24" ry="16" fill="none" stroke="currentColor" stroke-width="4"/>
    <circle cx="50" cy="50" r="9" fill="currentColor"/>
    <circle cx="50" cy="50" r="3.5" fill="#ffffff"/>
    <path d="M35 58 Q50 62 65 58" fill="none" stroke="currentColor" stroke-width="2"/>
  `,
  "onda-fractal": `
    <path d="M20 50 Q40 30 60 50 T100 50" fill="none" stroke="currentColor" stroke-width="4"/>
    <path d="M20 50 Q40 70 60 50 T100 50" fill="none" stroke="currentColor" stroke-width="3" opacity=".5"/>
  `,
  "girassol-acido": `
    ${Array.from({ length: 10 }, (_, i) => `
      <ellipse cx="50" cy="30" rx="6" ry="14" transform="rotate(${i * 36} 50 50)" fill="none" stroke="currentColor" stroke-width="3"/>
    `).join("")}
    <circle cx="50" cy="50" r="7" fill="currentColor"/>
  `,
  "mandala-orbital": `
    <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="3"/>
    <circle cx="50" cy="50" r="8" fill="currentColor"/>
    ${Array.from({ length: 8 }, (_, i) => `
      <circle cx="50" cy="30" r="3" transform="rotate(${i * 45} 50 50)" fill="currentColor" opacity=".7"/>
    `).join("")}
  `,
  "espiral-cromatica": `
    <path d="M50 50 Q30 20 10 50 Q30 80 50 80 Q70 20 90 50 Q70 80 50 50" fill="none" stroke="currentColor" stroke-width="3"/>
    <circle cx="50" cy="50" r="5" fill="currentColor"/>
  `,
  "buraco-negro": `
    <circle cx="50" cy="50" r="18" fill="currentColor"/>
    <circle cx="50" cy="50" r="10" fill="none" stroke="#ffffff" stroke-width="2" strokeDasharray="4 4"/>
    <path d="M35 50 A15 15 0 0 1 65 50" fill="none" stroke="#ffffff" stroke-width="1" opacity=".4"/>
  `,
  "galaxia-espiral": `
    <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="3"/>
    <path d="M50 50 Q70 30 90 50 Q70 70 50 50" fill="none" stroke="currentColor" stroke-width="3" opacity=".7"/>
    <path d="M50 50 Q30 70 10 50 Q30 30 50 50" fill="none" stroke="currentColor" stroke-width="2" opacity=".5"/>
    <circle cx="50" cy="50" r="6" fill="currentColor"/>
  `,
  "portal-dimensional": `
    <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" stroke-width="5"/>
    <circle cx="50" cy="50" r="14" fill="none" stroke="#ffffff" stroke-width="2"/>
    <circle cx="50" cy="50" r="6" fill="currentColor"/>
    <path d="M30 50 A20 20 0 0 1 70 50" fill="none" stroke="#ffffff" stroke-width="1" opacity=".3"/>
  `,
  "nebulosa-orion": `
    <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="4"/>
    <circle cx="35" cy="35" r="5" fill="currentColor" opacity=".8"/>
    <circle cx="65" cy="65" r="5" fill="currentColor" opacity=".8"/>
    <circle cx="30" cy="70" r="4" fill="currentColor" opacity=".6"/>
    <circle cx="70" cy="30" r="4" fill="currentColor" opacity=".6"/>
  `,
  singularidade: `
    <circle cx="50" cy="50" r="20" fill="currentColor"/>
    <circle cx="50" cy="50" r="12" fill="none" stroke="#ffffff" stroke-width="3"/>
    <circle cx="50" cy="50" r="4" fill="#ffffff"/>
    <path d="M30 50 Q50 20 70 50 Q50 80 30 50" fill="none" stroke="#ffffff" stroke-width="1" opacity=".4"/>
  `,
  "warp-speed": `
    <line x1="20" y1="50" x2="40" y2="50" stroke="currentColor" stroke-width="6" strokeLinecap="round"/>
    <line x1="60" y1="50" x2="80" y2="50" stroke="currentColor" stroke-width="6" strokeLinecap="round"/>
    <line x1="35" y1="35" x2="65" y2="65" stroke="currentColor" stroke-width="4" strokeLinecap="round"/>
    <line x1="65" y1="35" x2="35" y2="65" stroke="currentColor" stroke-width="4" strokeLinecap="round"/>
    <circle cx="50" cy="50" r="4" fill="currentColor"/>
  `,
};

export function getStampSvg(stampId: string): string | undefined {
  return STAMP_SVGS[stampId];
}
