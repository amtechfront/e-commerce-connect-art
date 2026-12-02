import Link from "next/link";
import { ClearCartOnMount } from "@/components/ClearCartOnMount";

const TEXTOS: Record<string, { titulo: string; texto: string }> = {
  approved: {
    titulo: "Pagamento aprovado",
    texto: "Obrigado pela compra! Vamos começar a produzir a sua camiseta.",
  },
  pending: {
    titulo: "Aguardando o pagamento",
    texto: "Seu pedido foi criado. Assim que o pagamento for confirmado pelo Mercado Pago, começamos a produção.",
  },
};

export default async function ConfirmacaoPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const msg = TEXTOS[status ?? ""] ?? {
    titulo: "Pedido recebido",
    texto: "Obrigado! Assim que o pagamento for confirmado, começamos a produzir a sua camiseta.",
  };

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <ClearCartOnMount />
      <p className="text-base text-muted">Etapa 3 de 3</p>
      <h1 className="glow-text mt-2 text-3xl font-extrabold">{msg.titulo}</h1>
      <p className="mt-4 text-xl text-muted">{msg.texto}</p>
      <ol className="mt-8 w-full space-y-2 text-left text-lg">
        <li className="hud p-4">1. O Mercado Pago confirma o pagamento.</li>
        <li className="hud p-4">2. Produzimos a sua peça sob encomenda.</li>
        <li className="hud p-4">3. Enviamos para o endereço informado no pagamento.</li>
      </ol>
      <Link href="/" className="neon-btn mt-8">Voltar para a loja</Link>
    </div>
  );
}
