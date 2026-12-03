import { NextResponse } from "next/server";
import { client, Payment } from "@/lib/mercadopago";
import { mpSignatureIsValid } from "@/lib/mp-signature";
import { setOrderStatus, statusFromPayment } from "@/lib/orders";
import { getDb } from "@/lib/db";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { logSecurityEvent } from "@/lib/security-log";

export async function POST(req: Request) {
  const rl = rateLimit(req.headers);
  const ip = getClientIp(req.headers);

  if (rl.banned) {
    await logSecurityEvent({
      eventType: "ip_banned",
      path: "/api/webhook",
      description: `IP banido tentou acessar webhook - IP: ${ip}`,
      severity: "critical",
      metadata: {
        ip,
        banRemainingMs: rl.banRemainingMs ?? 0,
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
      path: "/api/webhook",
      description: `Rate limit excedido no webhook - IP: ${ip}`,
      severity: "medium",
      metadata: { ip },
    });
    return NextResponse.json({ error: "Muitas requisições. Tente novamente em 1 minuto." }, { status: 429 });
  }

  try {
    const url = new URL(req.url);
    const body = await req.json().catch(() => ({}));
    const type = body?.type ?? url.searchParams.get("type");
    const dataId = String(body?.data?.id ?? url.searchParams.get("data.id") ?? "");

    // Outros tipos de aviso (merchant_order etc.) não precisam de ação.
    if (type !== "payment" || !dataId) return NextResponse.json({ ok: true });

    const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET;
    if (!secret) {
      return NextResponse.json({ error: "Webhook nao configurado" }, { status: 500 });
    }

    const valid = mpSignatureIsValid({
      secret,
      signature: req.headers.get("x-signature") ?? "",
      requestId: req.headers.get("x-request-id") ?? "",
      dataId,
    });
    if (!valid) return NextResponse.json({ error: "Assinatura invalida" }, { status: 401 });

    // Sempre busca o pagamento no Mercado Pago em vez de confiar no corpo da requisição.
    const payment = await new Payment(client).get({ id: dataId });
    const orderId = payment.external_reference;
    const next = statusFromPayment(payment.status);

    if (!orderId || !next) return NextResponse.json({ ok: true });

    // IDEMPOTÊNCIA: se o pagamento já foi registrado neste pedido, ignora.
    const db = await getDb();
    const existing = await db.execute({
      sql: "SELECT mp_payment_id FROM orders WHERE id = ?",
      args: [orderId],
    });
    if (existing.rows[0]?.mp_payment_id === dataId) {
      return NextResponse.json({ ok: true });
    }

    console.log("Webhook Mercado Pago - pagamento:", dataId, "status:", payment.status, "pedido:", orderId);

    await setOrderStatus(orderId, next, dataId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    // Erro nosso ou do Mercado Pago: devolve 500 para ele tentar avisar de novo mais tarde.
    console.error("Erro no webhook:", err);
    return NextResponse.json({ error: "Erro ao processar" }, { status: 500 });
  }
}
