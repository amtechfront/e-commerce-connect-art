import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { logSecurityEvent } from "@/lib/security-log";

export const dynamic = "force-dynamic";

export default async function HoneypotAdmin() {
  await requireAdmin();

  // Esta pagina e um honeypot - apenas admins autorizados veem algo,
  // qualquer acesso a esta rota por atacantes ja foi filtrado por requireAdmin
  // mas a rota existe para detectar quem tenta acessar caminhos incomuns
  await logSecurityEvent({
    eventType: "honeypot_access",
    path: "/admin/honeypot",
    description: "Acesso a pagina honeypot de admin detectado",
    severity: "medium",
  });

  return (
    <div className="mx-auto max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-extrabold text-red-600">Sistema de Seguranca</h1>
      <p className="mt-2 text-muted">
        Esta area e monitorada. Todos os acessos sao registrados.
      </p>
      <div className="mt-6 p-4 border border-red-200 bg-red-50 rounded">
        <h2 className="font-semibold text-red-800">Honeypot Ativo</h2>
        <p className="text-sm text-red-700 mt-2">
          Esta pagina nao contem dados reais. Ela existe para detectar
          tentativas de acesso nao autorizado ao painel administrativo.
        </p>
      </div>
      <div className="mt-6">
        <a href="/admin" className="neon-btn">Voltar ao Painel</a>
      </div>
    </div>
  );
}
