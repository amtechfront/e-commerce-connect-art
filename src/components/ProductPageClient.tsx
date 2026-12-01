"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/types";
import { useCart } from "@/components/CartProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { formatBRL } from "@/lib/format";

export function ProductPageClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [variantId, setVariantId] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const variant = product.variants.find((v) => v.id === variantId);

  const handleAdd = () => {
    if (!variant) return;
    addItem(product, variant);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handlePersonalizar = () => {
    if (!variant) return;
    router.push(`/personalizar/${product.slug}?size=${variant.size}`);
  };

  const message = `Olá! Quero comprar a ${product.name}${variant ? `, tamanho ${variant.size}` : ""}, por ${formatBRL(product.price)}.`;

  return (
    <div className="flex flex-col justify-center">
      <p className="text-lg text-neon">Coleção 01</p>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{product.name}</h1>
      <p className="glow-text mt-3 text-3xl font-bold">{formatBRL(product.price)}</p>
      <p className="mt-5 max-w-md text-xl leading-snug text-muted">{product.description}</p>

      <p className="mt-8 text-lg font-semibold">Tamanho</p>
      <div className="mt-3 flex flex-wrap gap-3" role="group" aria-label="Escolha o tamanho">
        {product.variants.map((v) => (
          <button key={v.id} type="button" className="size-btn" aria-pressed={v.id === variantId} disabled={v.stock === 0} onClick={() => setVariantId(v.id)}>
            {v.size}
          </button>
        ))}
      </div>
      {variant && variant.stock <= 3 && <p className="mt-3 text-neon">Restam só {variant.stock} peças neste tamanho.</p>}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="button" className="neon-btn" disabled={!variant} onClick={handlePersonalizar}>
          {added ? "✓ Adicionado!" : variant ? "Personalizar e comprar" : "Escolha um tamanho"}
        </button>
        <WhatsAppButton message={message} />
      </div>
      <Link href="/carrinho" className="mt-6 text-lg text-neon underline-offset-4 hover:underline">Ver minha sacola</Link>
    </div>
  );
}
