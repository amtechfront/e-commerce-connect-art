"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-20 border-t border-neon/20">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8">
        <span className="font-display text-base font-extrabold">
          Connect<span className="glow-text">-art</span>
        </span>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-1 text-muted">
          <Link href="/#disponiveis" className="hover:text-neon">Coleção</Link>
          <Link href="/#como-funciona" className="hover:text-neon">Como funciona</Link>
          <Link href="/carrinho" className="hover:text-neon">Sacola</Link>
        </nav>
        <p className="w-full text-muted sm:w-auto">© 2026 Connect-art. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
