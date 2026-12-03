import Link from "next/link";
import { requireIncidentAuth, getSecurityStats } from "@/lib/security-log";
import { getAllBans } from "@/lib/ip-ban";

export default async function IncidentPage() {
  await requireIncidentAuth();

  const stats = await getSecurityStats();
  const bannedIps = await getAllBans();

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neon/20 pb-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold">Relatorios de Incidentes<span className="text-neon"> Connect-art</span></h1>
          <p className="text-muted">Monitoramento de eventos de seguranca e tentativas de ataque.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin" className="neon-btn">Voltar ao Painel</Link>
          <form action={"/admin/incidentes/logout"} method="POST">
            <button type="submit" className="ghost-btn">Sair</button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-4 bg-neutral-900/50 rounded-lg border border-neon/20">
          <p className="text-xs text-muted uppercase tracking-wider">Total de Incidentes</p>
          <p className="text-3xl font-extrabold text-neon">{stats.total}</p>
        </div>
        <div className="p-4 bg-neutral-900/50 rounded-lg border border-red-500/20">
          <p className="text-xs text-red-400 uppercase tracking-wider">Criticos</p>
          <p className="text-3xl font-extrabold text-red-400">{stats.bySeverity.critical || 0}</p>
        </div>
        <div className="p-4 bg-neutral-900/50 rounded-lg border border-orange-500/20">
          <p className="text-xs text-orange-400 uppercase tracking-wider">Altos</p>
          <p className="text-3xl font-extrabold text-orange-400">{stats.bySeverity.high || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="p-4 bg-neutral-900/50 rounded-lg border border-neon/20">
          <h2 className="text-lg font-semibold mb-4">Incidentes por Severidade</h2>
          <ul className="space-y-3">
            {Object.entries(stats.bySeverity).map(([sev, count]) => (
              <li key={sev} className="flex justify-between text-sm">
                <span className={sev === "critical" ? "text-red-400" : sev === "high" ? "text-orange-400" : "text-muted"}>
                  {sev.charAt(0).toUpperCase() + sev.slice(1)}
                </span>
                <span className="font-mono">{count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-4 bg-neutral-900/50 rounded-lg border border-neon/20">
          <h2 className="text-lg font-semibold mb-4">Incidentes por Tipo</h2>
          <ul className="space-y-3">
            {Object.entries(stats.byType).map(([type, count]) => (
              <li key={type} className="flex justify-between text-sm truncate">
                <span className="text-muted">{type}</span>
                <span className="font-mono">{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="p-4 bg-neutral-900/50 rounded-lg border border-neon/20">
        <h2 className="text-lg font-semibold mb-4">Incidentes Recentes</h2>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-neon/20">
              <th className="pb-2 text-muted">Horario</th>
              <th className="pb-2 text-muted">Tipo</th>
              <th className="pb-2 text-muted">Caminho</th>
              <th className="pb-2 text-muted">Severidade</th>
              <th className="pb-2 text-muted">Descricao</th>
            </tr>
          </thead>
          <tbody>
            {stats.recent.map((e, idx) => (
              <tr key={e.id ?? idx} className="border-b border-neutral-800/50">
                <td className="py-2 text-muted font-mono">{e.timestamp ? new Date(e.timestamp).toLocaleString("pt-BR") : "-"}</td>
                <td className="py-2 text-muted">{e.eventType}</td>
                <td className="py-2 text-muted font-mono">{e.path}</td>
                <td className="py-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                    e.severity === "critical" ? "bg-red-500/20 text-red-400" :
                    e.severity === "high" ? "bg-orange-500/20 text-orange-400" :
                    e.severity === "medium" ? "bg-yellow-500/20 text-yellow-400" :
                    "bg-neutral-600 text-muted"
                  }`}>
                    {e.severity}
                  </span>
                </td>
                <td className="py-2 text-neutral-400 truncate max-w-xs">{e.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {stats.recent.length === 0 && (
          <p className="text-muted text-center py-4">Nenhum incidente registrado ainda.</p>
        )}
      </div>

      {bannedIps.length > 0 && (
        <div className="mt-8 p-4 bg-red-900/30 rounded-lg border border-red-500/40">
          <h2 className="text-lg font-semibold text-red-400 mb-4">IPs Bloqueados Temporariamente</h2>
          <p className="text-sm text-red-200 mb-4">
            Esses IPs estao bloqueados por 5 minutos devido a muitas tentativas falhas. O bloqueio expira automaticamente.
          </p>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-red-500/20">
                <th className="pb-2 text-red-300">IP</th>
                <th className="pb-2 text-red-300">Motivo</th>
                <th className="pb-2 text-red-300">Tentativas</th>
                <th className="pb-2 text-red-300">Tempo Restante</th>
              </tr>
            </thead>
            <tbody>
              {bannedIps.map((ban) => (
                <tr key={ban.ip} className="border-b border-red-900/20">
                  <td className="py-2 text-red-200 font-mono">{ban.ip}</td>
                  <td className="py-2 text-red-200 truncate max-w-xs">{ban.reason}</td>
                  <td className="py-2 text-red-200 font-mono">{ban.attempts}</td>
                  <td className="py-2 text-red-200 font-mono">
                    {Math.ceil(ban.remainingMs / 1000)}s
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
