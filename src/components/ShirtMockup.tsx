"use client";

import type { StampPosition } from "@/types";
import { getStampSvg } from "@/components/stamp-svgs";

// SVG da camisa — frente (arquivo 295242.svg na raiz)
const SHIRT_FRONT_PATH =
  "M3300 9506 c-35 -9 -2950 -1550 -3127 -1653 -55 -32 -120 -103 -146 -161 -30 -66 -30 -179 1 -246 39 -87 1065 -1716 1107 -1758 22 -23 69 -55 105 -72 58 -27 75 -31 155 -31 55 0 104 6 125 14 19 8 381 198 803 423 422 224 770 408 773 408 2 0 4 -1384 4 -3075 l0 -3074 21 -55 c39 -106 142 -191 259 -216 41 -8 808 -10 3045 -8 l2990 3 50 23 c104 48 165 109 203 204 16 40 17 238 22 3124 l5 3081 760 -405 c418 -223 789 -416 825 -428 139 -50 291 -15 392 90 37 39 1065 1676 1100 1752 31 67 31 180 1 246 -26 58 -91 129 -146 161 -192 111 -3075 1635 -3120 1649 -55 17 -116 18 -977 18 l-918 0 -11 -33 c-40 -121 -309 -220 -742 -274 -110 -13 -217 -18 -459 -18 -242 0 -349 5 -459 18 -438 54 -701 151 -742 274 l-11 33 -921 -1 c-695 0 -933 -3 -967 -13z";

// SVG da camisa — costas (espelhado horizontalmente da frente)
const SHIRT_BACK_PATH = SHIRT_FRONT_PATH;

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

  const shirtPath = side === "frente" ? SHIRT_FRONT_PATH : SHIRT_BACK_PATH;
  const isBack = side === "costas";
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
        viewBox="0 0 1280 952"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", filter: "drop-shadow(0 0 8px rgba(0,0,0,0.3))" }}
      >
        {isBack ? (
          <g transform="scale(-1, 1) translate(-1280, 0)">
            <path d={shirtPath} fill={fill} stroke={borderColor} strokeWidth="4" />
          </g>
        ) : (
          <path d={shirtPath} fill={fill} stroke={borderColor} strokeWidth="4" />
        )}
      </svg>

      {stampContent && (
        <div
          className="absolute flex items-center justify-center opacity-95 transition-opacity duration-300 pointer-events-none"
          style={{
            width: stampSize,
            height: stampSize,
            top: "30%", // região do peito / costas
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
