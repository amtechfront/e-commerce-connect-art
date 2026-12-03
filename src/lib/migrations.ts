import "server-only";
import { getDb } from "@/lib/db";

/**
 * Registro simples de migrações versionadas.
 * Cada migracao tem um ID crescente e e aplicada no maximo uma vez.
 * Para adicionar uma nova mudanca de schema, crie uma nova funcao aqui
 * e registre-a no array MIGRATIONS.
 */
export type Migration = {
  id: number;
  name: string;
  up: (db: Awaited<ReturnType<typeof getDb>>) => Promise<void>;
};

const MIGRATIONS: Migration[] = [
  {
    id: 1,
    name: "initial_schema",
    up: async (db) => {
      // O schema inicial ja e criado em db.ts via CREATE TABLE IF NOT EXISTS.
      // Esta migracao apenas registra a versao base.
      await db.execute({
        sql: `
          CREATE TABLE IF NOT EXISTS schema_migrations (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            applied_at TEXT NOT NULL DEFAULT (datetime('now'))
          )
        `,
        args: [],
      });
    },
  },
  // Exemplo de futura migracao (descomente e adicione quando necessario):
  /*
  {
    id: 2,
    name: "add_coupon_code_to_orders",
    up: async (db) => {
      await db.execute({
        sql: "ALTER TABLE orders ADD COLUMN coupon_code TEXT",
        args: [],
      });
    },
  },
  */
];

export async function runMigrations(): Promise<void> {
  const db = await getDb();

  // Garante que a tabela de controle exista
  await MIGRATIONS[0].up(db);

  const { rows: applied } = await db.execute({
    sql: "SELECT id FROM schema_migrations ORDER BY id",
    args: [],
  });
  const appliedIds = new Set(applied.map((r) => Number(r.id)));

  for (const migration of MIGRATIONS) {
    if (appliedIds.has(migration.id)) continue;
    await migration.up(db);
    await db.execute({
      sql: "INSERT INTO schema_migrations (id, name) VALUES (?, ?)",
      args: [migration.id, migration.name],
    });
  }
}
