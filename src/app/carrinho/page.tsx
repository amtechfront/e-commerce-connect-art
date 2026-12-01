"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { formatBRL } from "@/lib/format";

export default function CarrinhoPage() {
  const { items, ready, total, updateQty, removeItem } = useCart();

  if (!ready) return <div className="min-h-[60vh]" />;

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="glow-text text-2xl font-extrabold">Sua sacola está vazia</h1>
        <p className="mt-3 text-xl text-muted">Escolha uma camiseta e ela aparece aqui.</p>
        <Link href="/" className="neon-btn mt-8">Voltar para a loja</Link>
      </div>
    );
  }

  const message =
    "Olá! Quero fazer este pedido:\n" +
    items.map((i) => `- ${i.quantity}x ${i.name} (${i.size}) = ${formatBRL(i.price * i.quantity)}`).join("\n") +
    `\nTotal: ${formatBRL(total)}`;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 md:py-16">
      <h1 className="glow-text text-3xl font-extrabold">Sua sacola</h1>
      <ul className="mt-8 space-y-4">
        {items.map((item) => (
          <li key={item.variantId} className="hud flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <p className="font-display text-sm font-bold">{item.name}</p>
              <p className="text-muted">Tamanho {item.size} · {formatBRL(item.price)}</p>
              {item.customization && (
                <>
                  <p className="text-xs text-neon mt-1">
                    Estampa: {item.customization.stampName} · Cor: {item.customization.shirtColor} · Posição:{" "}
                    {item.customization.position}
                  </p>
                  {item.customization.notes && (
                    <p className="text-xs text-muted italic mt-1">Obs.: {item.customization.notes}</p>
                  )}
                </>
              )}
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-muted">
                Qtd
                <input type="number" min={1} max={item.stock} value={item.quantity} className="field" onChange={(e) => updateQty(item.variantId, Number(e.target.value))} />
              </label>
              <span className="w-28 text-right text-xl font-bold">{formatBRL(item.price * item.quantity)}</span>
              <button type="button" className="text-muted underline-offset-4 hover:text-neon hover:underline" onClick={() => removeItem(item.variantId)}>Remover</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex items-center justify-between border-t border-neon/25 pt-6">
        <span className="text-xl text-muted">Total</span>
        <span className="glow-text text-3xl font-bold">{formatBRL(total)}</span>
      </div>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/" className="ghost-btn">Continuar comprando</Link>
        <Link href="/checkout" className="neon-btn">Finalizar compra</Link>
        <WhatsAppButton message={message} label="Pedir pelo WhatsApp" />
      </div>
    </div>
  );
}
