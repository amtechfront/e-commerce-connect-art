import { headers } from "next/headers";

// Rate limit simples em memória (desenvolvimento/local).
// Em produção, usar Redis/Upstash e compartilhar entre instâncias.
interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();
const WINDOW_MS = 60 * 1000; // 1 minuto
const MAX_REQUESTS = 10; // por IP por minuto

function getIdentifier(reqHeaders: Headers): string {
  const forwarded = reqHeaders.get("x-forwarded-for");
  const real = reqHeaders.get("x-real-ip");
  const ip = forwarded?.split(",")[0]?.trim() || real || "unknown";
  return ip;
}

export function rateLimit(reqHeaders: Headers): { ok: boolean; remaining: number; resetAt: number } {
  const id = getIdentifier(reqHeaders);
  const now = Date.now();
  const entry = store.get(id);

  if (!entry || now > entry.resetAt) {
    store.set(id, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, remaining: MAX_REQUESTS - 1, resetAt: now + WINDOW_MS };
  }

  if (entry.count >= MAX_REQUESTS) {
    return { ok: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count++;
  return { ok: true, remaining: MAX_REQUESTS - entry.count, resetAt: entry.resetAt };
}

export function rateLimitKey(key: string): { ok: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, remaining: MAX_REQUESTS - 1, resetAt: now + WINDOW_MS };
  }

  if (entry.count >= MAX_REQUESTS) {
    return { ok: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count++;
  return { ok: true, remaining: MAX_REQUESTS - entry.count, resetAt: entry.resetAt };
}

// Limpa entradas expiradas periodicamente (simples, para não vazar memória)
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store.entries()) {
    if (now > entry.resetAt) store.delete(key);
  }
}, WINDOW_MS);
