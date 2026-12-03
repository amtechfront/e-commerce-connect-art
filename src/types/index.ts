export type Size = "P" | "M" | "G" | "GG";
export type ArtKey = "head" | "planet" | "eye" | "signal" | "bloom" | "ufo" | "stars";

export type StampPosition = "frente" | "costas";
export type ShirtColor = "preta" | "branca" | "cinza" | "off-white";

export interface Stamp {
  id: string;
  name: string;
  /** Chave do desenho em StampGlyph */
  glyph: string;
  image: string;
  active: boolean;
  /** Cor da tinta em camiseta escura */
  ink: string;
  /** Cor da tinta em camiseta clara (mais fechada, para dar contraste) */
  inkLight: string;
}

export interface Customization {
  stampId: string;
  stampName: string;
  stampImage: string;
  shirtColor: ShirtColor;
  position: StampPosition;
  notes?: string;
}

export interface Variant {
  id: string;
  size: Size;
  color: string;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  art: ArtKey;
  shirt: string;
  ink: string;
  variants: Variant[];
  available: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  size: Size;
  price: number;
  quantity: number;
  stock: number;
  customization?: Customization;
}
