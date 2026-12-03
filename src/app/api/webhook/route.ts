import { NextResponse } from "next/server";
import { client, Payment } from "@/lib/mercadopago";
import { mpSignatureIsValid } from "@/lib/mp-signature";
import { setOrderStatus, statusFromPayment } from "@/lib/orders";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const rl = rateLimit(req.headers);
  if (!rl.ok) {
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
    console.log("Webhook Mercado Pago - pagamento:", dataId, "status:", payment.status, "pedido:", orderId);

    if (orderId && next) await setOrderStatus(orderId, next, dataId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    // Erro nosso ou do Mercado Pago: devolve 500 para ele tentar avisar de novo mais tarde.
    console.error("Erro no webhook:", err);
    return NextResponse.json({ error: "Erro ao processar" }, { status: 500 });
  }
}
