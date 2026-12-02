import { getProductBySlug } from "@/data/products";
import { getStampById } from "@/data/stamps";
import type { ShirtColor, Size, StampPosition } from "@/types";

export const SHIRT_COLORS: Record<ShirtColor, { label: string; hex: string; light: boolean }> = {
  preta: { label: "Preta", hex: "#15181f", light: false },
  branca: { label: "Branca", hex: "#f1f4f8", light: true },
  cinza: { label: "Cinza", hex: "#5b6472", light: false },
  "off-white": { label: "Off-white", hex: "#e8e0d0", light: true },
};

export const POSITIONS: Record<StampPosition, string> = {
  frente: "Frente",
  costas: "Costas",
};

export const MAX_QTY_PER_LINE = 10;

interface CustomParts {
  slug: string;
  stampId: string;
  shirtColor: ShirtColor;
  position: StampPosition;
  size: Size;
}

export function customVariantId(p: CustomParts): string {
  return ["custom", p.slug, p.stampId, p.shirtColor, p.position, p.size].join(":");
}

// Lê e valida o identificador de uma camiseta personalizada.
// Preço, nome e estoque saem sempre do catálogo, no servidor.
export function parseCustomId(id: string) {
  const [tag, slug, stampId, color, position, size, ...rest] = id.split(":");
  if (tag !== "custom" || rest.length > 0) return undefined;
  const product = getProductBySlug(slug);
  const stamp = getStampById(stampId);
  if (!product || !stamp) return undefined;
  if (!(color in SHIRT_COLORS) || !(position in POSITIONS)) return undefined;
  const variant = product.variants.find((v) => v.size === size);
  if (!variant) return undefined;
  return {
    product,
    variant,
    stamp,
    shirtColor: color as ShirtColor,
    position: position as StampPosition,
  };
}
