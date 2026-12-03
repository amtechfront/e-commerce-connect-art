import { NextResponse } from "next/server";
import { client, Preference } from "@/lib/mercadopago";
import { createOrder, resolveLines, setOrderStatus } from "@/lib/orders";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { logSecurityEvent } from "@/lib/security-log";

export async function POST(req: Request) {
  const rl = rateLimit(req.headers);
  const ip = getClientIp(req.headers);

  if (rl.banned) {
    await logSecurityEvent({
      eventType: "ip_banned",
      path: "/api/checkout",
      description: `IP banido tentou acessar checkout - IP: ${ip}, Razão: ${rl.banReason ?? "rate_limit"}`,
      severity: "critical",
      metadata: {
      ip,
      banRemainingMs: rl.banRemainingMs ?? 0,
      banReason: rl.banReason ?? "rate_limit",
    },
    });
    return NextResponse.json(
      { error: "IP bloqueado temporariamente. Tente novamente em 5 minutos." },
      { status: 429 }
    );
  }

  if (!rl.ok) {
    await logSecurityEvent({
      eventType: "rate_limit",
      path: "/api/checkout",
      description: `Rate limit excedido no checkout - IP: ${ip}`,
      severity: "medium",
      metadata: { ip, remaining: rl.remaining },
    });
    return NextResponse.json({ error: "Muitas requisições. Tente novamente em 1 minuto." }, { status: 429 });
  }

  try {
    const body = await req.json().catch(() => null);
    const resolved = await resolveLines(body?.items);
    if (!resolved.ok) return NextResponse.json({ error: resolved.error }, { status: resolved.status });

    // O pedido é gravado antes de ir para o pagamento. Assim o webhook sabe qual pedido atualizar.
    const order = await createOrder("site", resolved.lines, resolved.totalCents);
    if ("error" in order) {
      return NextResponse.json({ error: order.error }, { status: 409 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || new URL(req.url).origin;
    try {
      const preference = new Preference(client);
      const result = await preference.create({
        body: {
          items: resolved.lines.map((l) => ({
            id: l.key,
            title: `${l.productName} (${l.size})${l.details ? ` - ${l.details}` : ""}`,
            quantity: l.quantity,
            unit_price: l.unitCents / 100,
            currency_id: "BRL",
          })),
          external_reference: order.id,
          back_urls: {
            success: `${baseUrl}/confirmacao?pedido=${order.id}`,
            failure: `${baseUrl}/carrinho`,
            pending: `${baseUrl}/confirmacao?pedido=${order.id}`,
          },
          auto_return: "approved",
          // O Mercado Pago só consegue avisar o webhook se o endereço for público (https).
          ...(baseUrl.startsWith("https://") ? { notification_url: `${baseUrl}/api/webhook` } : {}),
        },
      });
      return NextResponse.json({ init_point: result.init_point, orderId: order.id });
    } catch (err) {
      await setOrderStatus(order.id, "cancelado");
      throw err;
    }
  } catch (err) {
    console.error("Erro ao criar pagamento Mercado Pago:", err);
    return NextResponse.json({ error: "Erro ao criar pagamento" }, { status: 500 });
  }
}
