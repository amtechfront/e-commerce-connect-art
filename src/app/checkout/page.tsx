"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { describeItem } from "@/lib/cart-text";
import { formatBRL } from "@/lib/format";

export default function CheckoutPage() {
  const { items, ready, total, count } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!ready) return <div className="min-h-[60vh]" aria-busy="true" />;

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-extrabold">Sua sacola está vazia</h1>
        <p className="mt-3 text-xl text-muted">Adicione uma camiseta antes de finalizar a compra.</p>
        <Link href="/#disponiveis" className="neon-btn mt-8">Ver as camisetas</Link>
      </div>
    );
  }

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);
    try {
      // O servidor busca preço e nome no catálogo; aqui vai só o que a pessoa escolheu.
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Erro ao criar pagamento");
      if (!data.init_point) throw new Error("Resposta inválida do Mercado Pago");
      // A sacola só é esvaziada na página de confirmação, depois do pagamento.
      window.location.href = data.init_point;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível iniciar o pagamento. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-6 md:py-12">
      <ol aria-label="Etapas da compra" className="mb-8 flex gap-3 text-base text-muted">
        <li>1. Sacola</li>
        <li aria-current="step" className="font-bold text-neon">2. Pagamento</li>
        <li>3. Confirmação</li>
      </ol>

      <h1 className="text-3xl font-extrabold">Revise e pague</h1>
      <p className="mt-2 text-xl text-muted">Confira os itens. Você paga no ambiente seguro do Mercado Pago.</p>

      <section aria-labelledby="itens" className="hud mt-8 p-6">
        <h2 id="itens" className="text-base font-bold">{count} {count === 1 ? "item" : "itens"}</h2>
        <ul className="mt-4 divide-y divide-neon/15">
          {items.map((item) => (
            <li key={item.variantId} className="flex justify-between gap-4 py-3">
              <div>
                <p className="font-semibold">{item.quantity}x {item.name}</p>
                <p className="text-muted">{describeItem(item)}</p>
              </div>
              <span className="font-bold">{formatBRL(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 flex items-baseline justify-between border-t border-neon/25 pt-5">
          <span className="text-muted">Total</span>
          <span className="text-3xl font-bold">{formatBRL(total)}</span>
        </p>
      </section>

      {error && (
        <p role="alert" className="alert mt-6">
          {error} <Link href="/carrinho" className="font-semibold underline underline-offset-4">Voltar para a sacola</Link>
        </p>
      )}

      <button type="button" className="neon-btn mt-8 w-full" disabled={loading} aria-busy={loading} onClick={handleCheckout}>
        {loading ? "Abrindo o Mercado Pago..." : "Pagar com Pix ou cartão"}
      </button>
      <p className="mt-4 text-center text-muted">
        Não guardamos dados do seu cartão. <Link href="/carrinho" className="underline underline-offset-4 hover:text-neon">Voltar para a sacola</Link>
      </p>
    </div>
  );
}
