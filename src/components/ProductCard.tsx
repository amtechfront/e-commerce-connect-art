import Link from "next/link";
import type { Product } from "@/types";
import { Shirt } from "@/components/Shirt";
import { formatBRL } from "@/lib/format";

export function ProductCard({ product, className, style }: { product: Product; className?: string; style?: React.CSSProperties }) {
  const inStock = product.variants.filter((v) => v.stock > 0).map((v) => v.size);
  return (
    <Link href={`/produto/${product.slug}`} className={`hud group flex flex-col p-4 ${className ?? ''}`} style={style}>
      {/* TODO: trocar o desenho por next/image quando houver foto real em public/products/ */}
      <div className="grid aspect-square place-items-center rounded bg-[radial-gradient(circle_at_50%_40%,rgba(138,77,255,0.32),transparent_70%)]">
        <Shirt art={product.art} base={product.shirt} ink={product.ink} className="w-[78%] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2" />
      </div>
      <h3 className="mt-4 text-sm font-bold">{product.name}</h3>
      <p className="mt-1 text-muted">{inStock.length ? `Tamanhos: ${inStock.join(", ")}` : "Esgotado por enquanto"}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-2xl font-bold">{formatBRL(product.price)}</span>
        <span className="font-semibold text-neon group-hover:underline">Personalizar →</span>
      </div>
    </Link>
  );
}
