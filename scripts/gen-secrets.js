const { scryptSync, randomBytes } = require("node:crypto");

// Senha fixa para desenvolvimento local (troque se quiser)
const senha = "incidentes_123";

const salt = randomBytes(16);
const key = scryptSync(senha, salt, 64);
const passwordHash = `scrypt:${salt.toString("hex")}:${key.toString("hex")}`;
const sessionSecret = randomBytes(32).toString("hex");

console.log("INCIDENT_PASSWORD_HASH=" + passwordHash);
console.log("INCIDENT_SESSION_SECRET=" + sessionSecret);
