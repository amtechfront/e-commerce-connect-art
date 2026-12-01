"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export function Header() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b border-neon/20 bg-bg/80 shadow-[0_1px_18px_rgba(77,243,255,0.2)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-base font-extrabold tracking-tight sm:text-lg">
          Connect-art
        </Link>
        <nav className="flex items-center gap-6 text-lg font-semibold">
          <Link href="/#disponiveis" className="hidden transition-colors hover:text-neon sm:block">Disponíveis</Link>
          <Link href="/#encomenda" className="hidden transition-colors hover:text-neon sm:block">Sob encomenda</Link>
          <Link href="/carrinho" className="ghost-btn !px-4 !py-2" aria-label={`Sacola, ${count} itens`}>
            Sacola ({count})
          </Link>
        </nav>
      </div>
    </header>
  );
}
