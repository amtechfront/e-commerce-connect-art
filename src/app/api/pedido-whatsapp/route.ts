import { NextResponse } from "next/server";
import { createOrder, orderMessage, resolveLines } from "@/lib/orders";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { logSecurityEvent } from "@/lib/security-log";

// Registra o pedido antes de abrir o WhatsApp, para o pedido aparecer no painel.
export async function POST(req: Request) {
  const rl = rateLimit(req.headers);
  const ip = getClientIp(req.headers);

  if (rl.banned) {
    await logSecurityEvent({
      eventType: "ip_banned",
      path: "/api/pedido-whatsapp",
      description: `IP banido tentou acessar pedido-whatsapp - IP: ${ip}`,
      severity: "critical",
      metadata: {
        ip,
      },
    });
    return NextResponse.json(
      { error: "IP bloqueado temporariamente." },
      { status: 429 }
    );
  }

  if (!rl.ok) {
    await logSecurityEvent({
      eventType: "rate_limit",
      path: "/api/pedido-whatsapp",
      description: `Rate limit excedido no pedido-whatsapp - IP: ${ip}`,
      severity: "medium",
      metadata: {
        ip,
      },
    });
    return NextResponse.json({ error: "Muitas requisições. Tente novamente em 1 minuto." }, { status: 429 });
  }

  try {
    const body = await req.json().catch(() => null);
    const resolved = await resolveLines(body?.items);
    if (!resolved.ok) return NextResponse.json({ error: resolved.error }, { status: resolved.status });

    const order = await createOrder("whatsapp", resolved.lines, resolved.totalCents);
    if ("error" in order) {
      return NextResponse.json({ error: order.error }, { status: 409 });
    }
    return NextResponse.json({
      orderId: order.id,
      message: orderMessage(order.id, resolved.lines, resolved.totalCents),
    });
  } catch (err) {
    console.error("Erro ao registrar pedido do WhatsApp:", err);
    return NextResponse.json({ error: "Não foi possível registrar o pedido" }, { status: 500 });
  }
}
