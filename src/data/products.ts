import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "prod_001",
    slug: "nebulosa",
    name: "Camiseta Nebulosa",
    description: "Estampa psicodélica inspirada em nebulosas do espaço profundo. Feita sob encomenda.",
    price: 89.90,
    image: "/products/nebulosa.jpg",
    art: "planet",
    shirt: "#0b1624",
    ink: "#4df3ff",
    variants: [
      { id: "var_001_p", size: "P", color: "Preto", stock: 10 },
      { id: "var_001_m", size: "M", color: "Preto", stock: 5 },
      { id: "var_001_g", size: "G", color: "Preto", stock: 0 },
      { id: "var_001_gg", size: "GG", color: "Preto", stock: 3 },
    ],
    available: true,
  },
  {
    id: "prod_002",
    slug: "olho-cosmico",
    name: "Camiseta Olho Cósmico",
    description: "Olho que tudo vê em estampa cósmica com cores vibrantes. Feita sob encomenda.",
    price: 94.90,
    image: "/products/olho-cosmico.jpg",
    art: "eye",
    shirt: "#170f2c",
    ink: "#b98cff",
    variants: [
      { id: "var_002_p", size: "P", color: "Branco", stock: 8 },
      { id: "var_002_m", size: "M", color: "Branco", stock: 12 },
      { id: "var_002_g", size: "G", color: "Branco", stock: 7 },
      { id: "var_002_gg", size: "GG", color: "Branco", stock: 0 },
    ],
    available: true,
  },
  {
    id: "prod_003",
    slug: "onda-fractal",
    name: "Camiseta Onda Fractal",
    description: "Padrão fractal ondulante em tons psicodélicos. Feita sob encomenda.",
    price: 99.90,
    image: "/products/onda-fractal.jpg",
    art: "signal",
    shirt: "#07170f",
    ink: "#39ff88",
    variants: [
      { id: "var_003_p", size: "P", color: "Cinza", stock: 0 },
      { id: "var_003_m", size: "M", color: "Cinza", stock: 6 },
      { id: "var_003_g", size: "G", color: "Cinza", stock: 9 },
      { id: "var_003_gg", size: "GG", color: "Cinza", stock: 4 },
    ],
    available: true,
  },
  {
    id: "prod_004",
    slug: "girassol-acido",
    name: "Camiseta Girassol Ácido",
    description: "Girassol com estética ácida e cores neon. Feita sob encomenda.",
    price: 89.90,
    image: "/products/girassol-acido.jpg",
    art: "bloom",
    shirt: "#1a0b24",
    ink: "#ff4de0",
    variants: [
      { id: "var_004_p", size: "P", color: "Preto", stock: 11 },
      { id: "var_004_m", size: "M", color: "Preto", stock: 10 },
      { id: "var_004_g", size: "G", color: "Preto", stock: 8 },
      { id: "var_004_gg", size: "GG", color: "Preto", stock: 6 },
    ],
    available: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function findVariant(variantId: string) {
  for (const product of products) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return { product, variant };
  }
  return undefined;
}
