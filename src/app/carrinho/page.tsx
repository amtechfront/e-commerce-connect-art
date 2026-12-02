"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { Shirt } from "@/components/Shirt";
import { ShirtPreview } from "@/components/ShirtPreview";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { products } from "@/data/products";
import { describeItem } from "@/lib/cart-text";
import { formatBRL } from "@/lib/format";

export default function CarrinhoPage() {
  const { items, ready, total, updateQty, removeItem } = useCart();

  if (!ready) return <div className="min-h-[60vh]" aria-busy="true" />;

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-extrabold">Sua sacola está vazia</h1>
        <p className="mt-3 max-w-sm text-xl text-muted">Escolha uma camiseta, monte do seu jeito e ela aparece aqui.</p>
        <Link href="/#disponiveis" className="neon-btn mt-8">Ver as camisetas</Link>
      </div>
    );
  }

  const message =
    "Olá! Quero fazer este pedido:\n" +
    items.map((i) => `- ${i.quantity}x ${i.name} (${describeItem(i)}) = ${formatBRL(i.price * i.quantity)}`).join("\n") +
    `\nTotal: ${formatBRL(total)}`;

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 md:py-12">
      <h1 className="text-3xl font-extrabold">Sua sacola</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul className="space-y-4">
          {items.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            return (
              <li key={item.variantId} className="hud flex gap-4 p-4">
                <div className="grid h-24 w-24 flex-none place-items-center rounded bg-[radial-gradient(circle_at_50%_40%,rgba(138,77,255,0.3),transparent_70%)]">
                  {item.customization ? (
                    <ShirtPreview color={item.customization.shirtColor} stampId={item.customization.stampId} view={item.customization.position === "costas" ? "back" : "front"} className="w-20" />
                  ) : product ? (
                    <Shirt art={product.art} base={product.shirt} ink={product.ink} className="w-20" />
                  ) : null}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold">{item.name}</h2>
                    <p className="mt-1 text-muted">{describeItem(item)}</p>
                    <p className="mt-1">{formatBRL(item.price)} cada</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="stepper">
                      <button type="button" aria-label={`Diminuir quantidade de ${item.name}`} onClick={() => updateQty(item.variantId, item.quantity - 1)}>−</button>
                      <output aria-live="polite">{item.quantity}</output>
                      <button type="button" aria-label={`Aumentar quantidade de ${item.name}`} disabled={item.quantity >= item.stock} onClick={() => updateQty(item.variantId, item.quantity + 1)}>+</button>
                    </div>
                    <button type="button" className="min-h-11 px-2 text-muted underline underline-offset-4 hover:text-neon" onClick={() => removeItem(item.variantId)}>
                      Remover<span className="sr-only"> {item.name}</span>
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside aria-labelledby="resumo-sacola" className="h-fit lg:sticky lg:top-24">
          <div className="hud p-6">
          <h2 id="resumo-sacola" className="text-base font-bold">Resumo</h2>
          <p className="mt-4 flex items-baseline justify-between">
            <span className="text-muted">Total</span>
            <span className="text-3xl font-bold">{formatBRL(total)}</span>
          </p>
          <Link href="/checkout" className="neon-btn mt-6 w-full">Finalizar compra</Link>
          <p className="mt-3 text-center text-base text-muted">Pagamento seguro pelo Mercado Pago, com Pix ou cartão.</p>
          <div className="mt-5 flex flex-col gap-3 border-t border-neon/25 pt-5">
            <WhatsAppButton message={message} label="Pedir pelo WhatsApp" className="w-full" />
            <Link href="/#disponiveis" className="ghost-btn">Continuar comprando</Link>
          </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
