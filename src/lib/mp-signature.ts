import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Janela de tolerancia para o timestamp da assinatura do Mercado Pago.
 * Assinaturas com ts mais antigo que isso sao rejeitadas (previne replay attack).
 */
const TS_TOLERANCE_MS = 5 * 60 * 1000; // 5 minutos

/** Confere o cabeçalho x-signature que o Mercado Pago envia no webhook. */
export function mpSignatureIsValid(opts: {
  secret: string;
  signature: string;
  requestId: string;
  dataId: string;
}): boolean {
  const parts = Object.fromEntries(
    opts.signature.split(",").map((p) => {
      const [k, ...v] = p.trim().split("=");
      return [k, v.join("=")];
    })
  );
  if (!parts.ts || !parts.v1) return false;

  // REPLAY ATTACK: rejeita assinaturas com timestamp muito antigo ou no futuro
  const ts = Number(parts.ts);
  if (!Number.isFinite(ts)) return false;
  const now = Date.now();
  const tsMs = ts * 1000; // MP envia em segundos
  if (Math.abs(now - tsMs) > TS_TOLERANCE_MS) return false;

  const manifest = `id:${opts.dataId.toLowerCase()};request-id:${opts.requestId};ts:${parts.ts};`;
  const expected = createHmac("sha256", opts.secret).update(manifest).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(parts.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}
