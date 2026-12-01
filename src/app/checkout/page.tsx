"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { formatBRL } from "@/lib/format";

export default function CheckoutPage() {
  const { items, ready, total, count } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!ready) return <div className="min-h-[60vh]" />;

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="glow-text text-2xl font-extrabold">Sacola vazia</h1>
        <p className="mt-3 text-xl text-muted">Adicione itens antes de finalizar a compra.</p>
        <Link href="/" className="neon-btn mt-8">Ir para a loja</Link>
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
    <div className="mx-auto max-w-3xl px-6 py-10 md:py-16">
      <h1 className="glow-text text-3xl font-extrabold">Checkout</h1>
      <p className="mt-3 text-xl text-muted">Revise os itens e pague com Pix ou cartão.</p>
      <div className="hud mt-8 p-6">
        <h2 className="text-sm font-bold text-neon">Itens ({count})</h2>
        <div className="mt-4 space-y-3">
          {items.map((item) => (
            <div key={item.variantId} className="flex justify-between gap-4">
              <div>
                <span>{item.name}</span>
                <p className="text-muted">{item.size} · x{item.quantity}</p>
              </div>
              <span className="font-bold">{formatBRL(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex justify-between border-t border-neon/25 pt-5">
          <span className="text-xl text-muted">Total</span>
          <span className="glow-text text-2xl font-bold">{formatBRL(total)}</span>
        </div>
      </div>
      {error && <p role="alert" className="mt-6 rounded border border-[#ff4de0]/50 bg-[#ff4de0]/10 p-4 text-[#ff9bec]">{error}</p>}
      <button type="button" className="neon-btn mt-8 w-full" disabled={loading} onClick={handleCheckout}>
        {loading ? "Processando..." : "Pagar com Pix ou cartão"}
      </button>
      <p className="mt-4 text-center text-muted">Você será levado ao ambiente seguro do Mercado Pago para concluir o pagamento.</p>
    </div>
  );
}
