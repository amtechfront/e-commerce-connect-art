"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product } from "@/types";
import { Shirt } from "@/components/Shirt";
import { formatBRL } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const sizes = product.variants.filter((v) => v.stock > 0).map((v) => v.size);
  const firstSize = sizes[0];

  const handlePersonalizar = () => {
    if (!firstSize) return;
    router.push(`/personalizar/${product.slug}?size=${firstSize}`);
  };

  return (
    <Link href={`/produto/${product.slug}`} className="hud group flex flex-col p-4">
      {/* TODO: trocar o desenho por next/image quando houver foto real em public/products/ */}
      <div className="grid aspect-square place-items-center rounded bg-[radial-gradient(circle_at_50%_40%,rgba(138,77,255,0.35),transparent_70%)]">
        <Shirt art={product.art} base={product.shirt} ink={product.ink} className="w-[78%] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2" />
      </div>
      <h3 className="mt-4 text-sm font-bold">{product.name}</h3>
      <p className="mt-1 text-muted">{sizes.length ? `Tamanhos: ${sizes.join(" · ")}` : "Esgotado por enquanto"}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="glow-text text-2xl font-bold">{formatBRL(product.price)}</span>
        <span className="ghost-btn !px-4 !py-2">Comprar</span>
      </div>
      <button
        type="button"
        onClick={handlePersonalizar}
        disabled={!firstSize}
        className="mt-3 w-full neon-btn text-xs py-2"
      >
        Personalizar
      </button>
    </Link>
  );
}
