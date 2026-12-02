import { POSITIONS, SHIRT_COLORS } from "@/data/customize";
import type { CartItem } from "@/types";

/** Resumo de uma linha da sacola, para tela e mensagem de WhatsApp. */
export function describeItem(item: CartItem): string {
  const c = item.customization;
  if (!c) return `Tamanho ${item.size}`;
  return `Tamanho ${item.size} · Estampa ${c.stampName} · Camiseta ${SHIRT_COLORS[c.shirtColor].label.toLowerCase()} · ${POSITIONS[c.position]}`;
}
