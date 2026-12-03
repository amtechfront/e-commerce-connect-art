#!/usr/bin/env node
/**
 * Script para gerar as senhas do painel de incidentes do connect-art
 * 
 * Uso:
 *   node scripts/gen-incident-secrets.js
 * 
 * O script gera:
 *   1. INCIDENT_PASSWORD_HASH - hash scrypt com salt (para login do painel de incidentes)
 *   2. INCIDENT_SESSION_SECRET - segredo aleatório de 32+ bytes (para sessão do painel de incidentes)
 */

const { scryptSync, randomBytes } = require("node:crypto");

function generatePasswordHash(senha) {
  const salt = randomBytes(16);
  const key = scryptSync(senha, salt, 64);
  return `scrypt:${salt.toString("hex")}:${key.toString("hex")}`;
}

function generateSessionSecret() {
  return randomBytes(32).toString("hex");
}

// Senha padrão para o painel de incidentes (troque após gerar)
const DEFAULT_PASSWORD = "incident_viewer_2026";

console.log("================================================");
console.log("  GERADOR DE SENHAS - PAINEL DE INCIDENTES");
console.log("  Connect-art v6");
console.log("================================================");
console.log("");

console.log(">>> Senha padrão gerada: " + DEFAULT_PASSWORD);
console.log(">>> (altere essa senha no .env.local após gerar o hash)");
console.log("");

const passwordHash = generatePasswordHash(DEFAULT_PASSWORD);
const sessionSecret = generateSessionSecret();

console.log(">>> INCIDENT_PASSWORD_HASH=");
console.log("   " + passwordHash);
console.log("");
console.log(">>> INCIDENT_SESSION_SECRET=");
console.log("   " + sessionSecret);
console.log("");
console.log("================================================");
console.log("  COPIE E COLE ESTAS LINHAS NO .env.local:");
console.log("================================================");
console.log("");
console.log("# Painel de incidentes - Relatórios de segurança");
console.log("INCIDENT_PASSWORD_HASH=" + passwordHash);
console.log("INCIDENT_SESSION_SECRET=" + sessionSecret);
console.log("");
console.log("================================================");
console.log("  COMO TESTAR:");
console.log("================================================");
console.log("1. Adicione as linhas acima ao arquivo .env.local");
console.log("2. Reinicie o servidor: npm run dev");
console.log("3. Acesse: http://localhost:3000/admin/incidentes/login");
console.log("4. Login com a senha: " + DEFAULT_PASSWORD);
console.log("");
console.log(">>> IMPORTANTE: Troque a senha DEFAULT_PASSWORD no script");
console.log("    antes de usar em produção!");
console.log("================================================");
