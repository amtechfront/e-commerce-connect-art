"use client";

import type { StampPosition } from "@/types";
import { getStampSvg } from "@/components/stamp-svgs";

// Mesmo caminho SVG da camisa usado na pagina inicial (Shirt.tsx)
const TEE =
  "M72 12L22 42L40 82L58 72L58 206H142V72L160 82L178 42L128 12Q100 30 72 12Z";

const SHIRT_COLORS: Record<string, { label: string; hex: string; border: string }> = {
  preta: { label: "Preta", hex: "#0b0b12", border: "#1a1a2e" },
  branca: { label: "Branca", hex: "#f4f4f8", border: "#e2e8f0" },
  cinza: { label: "Cinza", hex: "#6b7280", border: "#9ca3af" },
  "off-white": { label: "Off-white", hex: "#e8e0d0", border: "#d1d5db" },
};

interface ShirtSideProps {
  shirtColor: string;
  stampId: string;
  stampName: string;
  size?: "small" | "medium" | "large";
}

function ShirtSide({
  shirtColor,
  stampId,
  stampName,
  size = "medium",
}: ShirtSideProps) {
  const stampSvg = getStampSvg(stampId);
  const color = SHIRT_COLORS[shirtColor] ?? SHIRT_COLORS.preta;
  const fill = color.hex;
  const stampSize = size === "small" ? 56 : size === "large" ? 82 : 68;
  const isDark = fill === "#0b0b12" || fill === "#6b7280";
  const stampColor = isDark ? "#ffffff" : "#000000";
  const borderColor = color.border;

  const stampContent = stampSvg ? (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      dangerouslySetInnerHTML={{ __html: stampSvg }}
      style={{ filter: "drop-shadow(0 0 8px currentColor)" }}
    />
  ) : null;

  return (
    <div
      className="relative w-80 h-92 flex items-center justify-center overflow-hidden rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)]"
      style={{ backgroundColor: "rgba(138, 77, 255, 0.05)", border: "1px solid rgba(77, 243, 255, 0.2)" }}
    >
      {/* Corpo da camisa — mesmo SVG da pagina inicial */}
      <svg
        viewBox="0 0 200 220"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", filter: "drop-shadow(0 0 12px rgba(0,0,0,0.4))" }}
      >
        <path d={TEE} fill={fill} stroke={borderColor} strokeWidth="2" />
        {/* Linha da gola (mesmo estilo da pagina inicial) */}
        <path d="M76 13Q100 38 124 13" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="3" />
      </svg>

      {/* Estampa sobreposta no centro do peito/costas */}
      {stampContent && (
        <div
          className="absolute flex items-center justify-center opacity-95 transition-opacity duration-300 pointer-events-none"
          style={{
            width: stampSize,
            height: stampSize,
            top: "36%", // regiao do peito
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <div
            className="flex items-center justify-center"
            style={{ color: stampColor }}
          >
            {stampContent}
          </div>
        </div>
      )}
      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] text-muted opacity-70 uppercase tracking-wider">
        {stampName}
      </span>
    </div>
  );
}

interface ShirtMockupProps {
  shirtColor: string;
  stampId: string;
  stampName: string;
  position: StampPosition;
  size?: "small" | "medium" | "large";
}

export function ShirtMockup({
  shirtColor,
  stampId,
  stampName,
  position,
  size = "medium",
}: ShirtMockupProps) {
  return (
    <div className="flex flex-col items-center gap-4 transition-all duration-300">
      {position === "frente-e-costas" ? (
        <div className="flex gap-4">
          <ShirtSide
            shirtColor={shirtColor}
            stampId={stampId}
            stampName={stampName}
            size={size}
          />
          <ShirtSide
            shirtColor={shirtColor}
            stampId={stampId}
            stampName={stampName}
            size={size}
          />
        </div>
      ) : (
        <ShirtSide
          shirtColor={shirtColor}
          stampId={stampId}
          stampName={stampName}
          size={size}
        />
      )}
    </div>
  );
}
