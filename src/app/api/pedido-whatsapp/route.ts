import { NextResponse } from "next/server";
import { createOrder, orderMessage, resolveLines } from "@/lib/orders";
import { rateLimit } from "@/lib/rate-limit";

// Registra o pedido antes de abrir o WhatsApp, para o pedido aparecer no painel.
export async function POST(req: Request) {
  const rl = rateLimit(req.headers);
  if (!rl.ok) {
    return NextResponse.json({ error: "Muitas requisições. Tente novamente em 1 minuto." }, { status: 429 });
  }

  try {
    const body = await req.json().catch(() => null);
    const resolved = await resolveLines(body?.items);
    if (!resolved.ok) return NextResponse.json({ error: resolved.error }, { status: resolved.status });

    const order = await createOrder("whatsapp", resolved.lines, resolved.totalCents);
    return NextResponse.json({
      orderId: order.id,
      message: orderMessage(order.id, resolved.lines, resolved.totalCents),
    });
  } catch (err) {
    console.error("Erro ao registrar pedido do WhatsApp:", err);
    return NextResponse.json({ error: "Não foi possível registrar o pedido" }, { status: 500 });
  }
}
