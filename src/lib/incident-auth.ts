import "server-only";

import { createHmac, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const INCIDENT_COOKIE = "__Host-incident_session";
const INCIDENT_MS = 24 * 60 * 60 * 1000; // 24h

export function isIncidentViewer(): boolean {
  return Boolean(process.env.INCIDENT_VIEWER_SECRET);
}

function incidentSecret(): string {
  const secret = process.env.INCIDENT_VIEWER_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("INCIDENT_VIEWER_SECRET nao definido ou muito curto (16+ chars)");
  }
  return secret;
}

function sign(payload: string): string {
  return createHmac("sha256", incidentSecret()).update(payload).digest("hex");
}

function tokenIsValid(token: string | undefined): boolean {
  if (!token || !isIncidentViewer()) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sign(exp));
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

function timingSafeEqual(a: Buffer, b: Buffer): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) result |= a[i] ^ b[i];
  return result === 0;
}

export async function isAuthorizedForIncidents(): Promise<boolean> {
  return tokenIsValid((await cookies()).get(INCIDENT_COOKIE)?.value);
}

export async function requireIncidentAuth(): Promise<void> {
  if (!(await isAuthorizedForIncidents())) redirect("/admin/incidentes/login");
}

export async function startIncidentSession(): Promise<void> {
  const exp = String(Date.now() + INCIDENT_MS);
  (await cookies()).set(INCIDENT_COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: true,
    path: "/",
    maxAge: INCIDENT_MS / 1000,
  });
}

export async function endIncidentSession(): Promise<void> {
  (await cookies()).delete(INCIDENT_COOKIE);
}
