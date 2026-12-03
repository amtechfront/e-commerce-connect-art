import "server-only";

interface IpBanEntry {
  bannedAt: number;
  expiresAt: number;
  reason: string;
  attempts: number;
}

const BAN_FILE = "data/ip-bans.json";
const BAN_TTL_MS = 5 * 60 * 1000; // 5 minutos (baixo para testes)
const MAX_ATTEMPTS_BEFORE_BAN = 15; // 15 tentativas falhas = ban temporário

const fs = require("node:fs");
const path = require("node:path");

function ensureDataDir(): void {
  const dir = path.dirname(BAN_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(BAN_FILE)) {
    fs.writeFileSync(BAN_FILE, JSON.stringify({}, null, 2));
  }
}

function readBans(): Record<string, IpBanEntry> {
  ensureDataDir();
  try {
    return JSON.parse(fs.readFileSync(BAN_FILE, "utf-8"));
  } catch {
    return {};
  }
}

function writeBans(bans: Record<string, IpBanEntry>): void {
  ensureDataDir();
  fs.writeFileSync(BAN_FILE, JSON.stringify(bans, null, 2));
}

export function isIpBanned(ip: string): { banned: boolean; remainingMs?: number; reason?: string } {
  const bans = readBans();
  const entry = bans[ip];
  if (!entry) return { banned: false };

  const now = Date.now();
  if (now > entry.expiresAt) {
    // Ban expirado, remove
    delete bans[ip];
    writeBans(bans);
    return { banned: false };
  }

  return {
    banned: true,
    remainingMs: entry.expiresAt - now,
    reason: entry.reason,
  };
}

export function recordFailedAttempt(ip: string, reason: string): { banned: boolean; attempts: number; remainingMs?: number } {
  const bans = readBans();
  const now = Date.now();
  const entry = bans[ip];

  if (entry && now > entry.expiresAt) {
    delete bans[ip];
  }

  const current = bans[ip] || { bannedAt: now, expiresAt: now + BAN_TTL_MS, reason, attempts: 0 };
  current.attempts++;
  current.reason = reason;

  if (current.attempts >= MAX_ATTEMPTS_BEFORE_BAN) {
    current.expiresAt = now + BAN_TTL_MS;
    bans[ip] = current;
    writeBans(bans);
    return { banned: true, attempts: current.attempts, remainingMs: current.expiresAt - now };
  }

  bans[ip] = current;
  writeBans(bans);
  return { banned: false, attempts: current.attempts };
}

export function clearIpBan(ip: string): void {
  const bans = readBans();
  delete bans[ip];
  writeBans(bans);
}

export function getAllBans(): Array<{ ip: string; reason: string; attempts: number; remainingMs: number }> {
  const bans = readBans();
  const now = Date.now();
  const result: Array<{ ip: string; reason: string; attempts: number; remainingMs: number }> = [];

  for (const [ip, entry] of Object.entries(bans)) {
    if (now > entry.expiresAt) continue;
    result.push({
      ip,
      reason: entry.reason,
      attempts: entry.attempts,
      remainingMs: entry.expiresAt - now,
    });
  }

  return result.sort((a, b) => b.remainingMs - a.remainingMs);
}
