"use client";

import { useEffect } from "react";
import { useCart } from "@/components/CartProvider";
import { useSearchParams } from "next/navigation";

/**
 * Esvazia a sacola apenas quando a pagina de confirmacao e carregada com
 * parametros validos (pedido e status/canal). Nao limpa em qualquer mount,
 * evitando perda de carrinho por refresh ou bookmark direto.
 */
export function ClearCartOnMount() {
  const { clear, ready } = useCart();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!ready) return;
    const pedido = searchParams.get("pedido");
    const status = searchParams.get("status");
    const canal = searchParams.get("canal");

    const isConfirmed =
      pedido && /^[A-Z0-9]{6}$/.test(pedido) && (status || canal === "whatsapp");

    if (isConfirmed) {
      clear();
    }
  }, [ready, clear, searchParams]);

  return null;
}
