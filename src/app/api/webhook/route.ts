import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { client, Payment } from "@/lib/mercadopago";

// Confere a assinatura que o Mercado Pago envia (header x-signature).
function signatureIsValid(req: Request, dataId: string): boolean {
  const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET;
  if (!secret) {
    console.warn("MERCADOPAGO_WEBHOOK_SECRET não definido: assinatura do webhook NÃO foi verificada.");
    return true;
  }
  const header = req.headers.get("x-signature") ?? "";
  const requestId = req.headers.get("x-request-id") ?? "";
  const parts = Object.fromEntries(header.split(",").map((p) => p.trim().split("=") as [string, string]));
  if (!parts.ts || !parts.v1) return false;

  const manifest = `id:${dataId.toLowerCase()};request-id:${requestId};ts:${parts.ts};`;
  const expected = createHmac("sha256", secret).update(manifest).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(parts.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  try {
    const url = new URL(req.url);
    const body = await req.json().catch(() => ({}));
    const type = body?.type ?? url.searchParams.get("type");
    const dataId = String(body?.data?.id ?? url.searchParams.get("data.id") ?? "");

    if (type === "payment" && dataId) {
      if (!signatureIsValid(req, dataId)) {
        return NextResponse.json({ error: "Assinatura inválida" }, { status: 401 });
      }
      // Sempre busca o pagamento no Mercado Pago em vez de confiar no corpo da requisição.
      const payment = await new Payment(client).get({ id: dataId });
      console.log("Webhook Mercado Pago - pagamento:", dataId, "status:", payment.status);

      if (payment.status === "approved") {
        // TODO: aqui você marca o pedido como pago no banco de dados e baixa o estoque.
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Erro no webhook:", err);
    return NextResponse.json({ ok: true });
  }
}
