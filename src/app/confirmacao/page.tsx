import Link from "next/link";
import { ClearCartOnMount } from "@/components/ClearCartOnMount";

const TEXTOS: Record<string, { titulo: string; texto: string; passos: string[] }> = {
  approved: {
    titulo: "Pagamento aprovado",
    texto: "Obrigado pela compra! Vamos começar a produzir a sua camiseta.",
    passos: ["O Mercado Pago confirmou o pagamento.", "Produzimos a sua peça sob encomenda.", "Enviamos para o endereço informado no pagamento."],
  },
  pending: {
    titulo: "Aguardando o pagamento",
    texto: "Seu pedido foi criado. Assim que o pagamento for confirmado pelo Mercado Pago, começamos a produção.",
    passos: ["O Mercado Pago confirma o pagamento.", "Produzimos a sua peça sob encomenda.", "Enviamos para o endereço informado no pagamento."],
  },
  whatsapp: {
    titulo: "Pedido registrado",
    texto: "Falta só enviar a mensagem que abriu no WhatsApp. Por lá combinamos o pagamento e a entrega.",
    passos: ["Envie a mensagem do pedido no WhatsApp.", "Combinamos o pagamento e a entrega com você.", "Produzimos e enviamos a sua peça."],
  },
};

const FALLBACK = TEXTOS.pending;

export default async function ConfirmacaoPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; pedido?: string; canal?: string }>;
}) {
  const { status, pedido, canal } = await searchParams;
  const key = canal === "whatsapp" ? "whatsapp" : status ?? "";
  const msg = TEXTOS[key] ?? FALLBACK;
  const code = pedido && /^[A-Z0-9]{6}$/.test(pedido) ? pedido : null;

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-10 text-center">
      <ClearCartOnMount />
      {code && <p className="text-lg text-muted">Pedido <strong className="text-text">#{code}</strong></p>}
      <h1 className="glow-text mt-2 text-3xl font-extrabold">{msg.titulo}</h1>
      <p className="mt-4 text-xl text-muted">{msg.texto}</p>
      <ol className="mt-8 w-full space-y-2 text-left text-lg">
        {msg.passos.map((p, i) => (
          <li key={p} className="hud p-4">{i + 1}. {p}</li>
        ))}
      </ol>
      <Link href="/" className="neon-btn mt-8">Voltar para a loja</Link>
    </div>
  );
}
