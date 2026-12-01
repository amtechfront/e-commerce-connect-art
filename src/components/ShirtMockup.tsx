"use client";

import type { StampPosition } from "@/types";
import { getStampSvg } from "@/components/stamp-svgs";

const TEE_PATH =
  "M72 12L22 42L40 82L58 72L58 206H142V72L160 82L178 42L128 12Q100 30 72 12Z";

const SHIRT_COLORS: Record<string, string> = {
  preta: "#0b0b12",
  branca: "#f4f4f8",
  cinza: "#6b7280",
  "off-white": "#e8e0d0",
};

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
  const stampSvg = getStampSvg(stampId);
  const fill = SHIRT_COLORS[shirtColor] ?? "#0b0b12";
  const scale = size === "small" ? 0.7 : size === "large" ? 1.1 : 1;

  const stampContent = stampSvg ? (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      dangerouslySetInnerHTML={{ __html: stampSvg }}
      style={{ filter: "drop-shadow(0 0 6px currentColor)" }}
    />
  ) : null;

  const renderSide = () => (
    <div
      className="relative w-48 h-56 flex items-center justify-center overflow-hidden rounded-lg shadow-[0_0_20px_rgba(0,0,0,0.4)]"
      style={{ backgroundColor: fill }}
    >
      {stampContent && (
        <div
          className="absolute inset-0 flex items-center justify-center opacity-95 transition-opacity duration-300"
          style={{
            width: 40 * scale,
            height: 40 * scale,
          }}
        >
          <div
            className="flex items-center justify-center"
            style={{
              color: fill === "#0b0b12" || fill === "#6b7280" ? "#ffffff" : "#000000",
            }}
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

  return (
    <div className="flex flex-col items-center gap-4 transition-all duration-300">
      {position === "frente-e-costas" ? (
        <div className="flex gap-4">
          {renderSide()}
          {renderSide()}
        </div>
      ) : (
        renderSide()
      )}
    </div>
  );
}
