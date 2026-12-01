"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/components/CartProvider";

export default function ConfirmacaoPage() {
  const { clear, ready } = useCart();

  useEffect(() => {
    if (ready) clear();
  }, [ready, clear]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="glow-text text-3xl font-extrabold">Pedido recebido</h1>
      <p className="mt-4 max-w-md text-xl text-muted">
        Obrigado pela compra! Assim que o pagamento for confirmado, vamos começar a produzir a sua camiseta.
      </p>
      <Link href="/" className="neon-btn mt-8">Voltar para a loja</Link>
    </div>
  );
}
