"use client";

import type { StampPosition } from "@/types";
import { getStampSvg } from "@/components/stamp-svgs";

// SVG simples de camisa — desenhado com paths básicos para garantir renderização
const SHIRT_FRONT_SVG = `
  <svg width="100%" height="100%" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid meet">
    <!-- Gola -->
    <path d="M70 30 Q100 20 130 30 L140 70 L140 210 H60 L60 70 Z" fill="currentColor" />
    <!-- Costura gola -->
    <path d="M70 30 Q100 20 130 30" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="2" />
  </svg>
`;

// SVG simples de camisa — costas (mesmo formato, sem gola visível à frente)
const SHIRT_BACK_SVG = `
  <svg width="100%" height="100%" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid meet">
    <!-- Gola costas (mais baixa) -->
    <path d="M80 35 Q100 30 120 35 L130 75 L130 210 H70 L70 75 Z" fill="currentColor" />
    <!-- Costura gola costas -->
    <path d="M80 35 Q100 30 120 35" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="2" />
  </svg>
`;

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
  side: "frente" | "costas";
  size?: "small" | "medium" | "large";
}

function ShirtSide({
  shirtColor,
  stampId,
  stampName,
  side,
  size = "medium",
}: ShirtSideProps) {
  const stampSvg = getStampSvg(stampId);
  const color = SHIRT_COLORS[shirtColor] ?? SHIRT_COLORS.preta;
  const fill = color.hex;
  const stampSize = size === "small" ? 50 : size === "large" ? 70 : 58;
  const isDark = fill === "#0b0b12" || fill === "#6b7280";
  const stampColor = isDark ? "#ffffff" : "#000000";

  const stampContent = stampSvg ? (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      dangerouslySetInnerHTML={{ __html: stampSvg }}
      style={{ filter: "drop-shadow(0 0 6px currentColor)" }}
    />
  ) : null;

  const shirtSvgContent = side === "frente" ? SHIRT_FRONT_SVG : SHIRT_BACK_SVG;
  const borderColor = color.border;

  return (
    <div
      className="relative w-48 h-56 flex items-center justify-center overflow-hidden rounded-lg shadow-[0_0_20px_rgba(0,0,0,0.4)]"
      style={{ backgroundColor: fill }}
    >
      {/* SVG da camisa com cor aplicada e borda para destacar do fundo */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 220"
        preserveAspectRatio="xMidYMid meet"
        style={{
          display: "block",
          filter: "drop-shadow(0 0 8px rgba(0,0,0,0.3))",
        }}
        dangerouslySetInnerHTML={{
          __html: shirtSvgContent.replace('fill="currentColor"', `fill="${fill}"`).replace(
            'stroke="rgba(0,0,0,0.2)"',
            `stroke="${borderColor}" strokeWidth="3"`,
          ),
        }}
      />

      {stampContent && (
        <div
          className="absolute flex items-center justify-center opacity-95 transition-opacity duration-300 pointer-events-none"
          style={{
            width: stampSize,
            height: stampSize,
            top: "28%", // região do peito / costas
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
            side="frente"
            size={size}
          />
          <ShirtSide
            shirtColor={shirtColor}
            stampId={stampId}
            stampName={stampName}
            side="costas"
            size={size}
          />
        </div>
      ) : (
        <ShirtSide
          shirtColor={shirtColor}
          stampId={stampId}
          stampName={stampName}
          side={position}
          size={size}
        />
      )}
    </div>
  );
}
