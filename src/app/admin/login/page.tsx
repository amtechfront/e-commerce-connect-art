import { redirect } from "next/navigation";
import { loginAction } from "@/app/admin/actions";
import { adminEnabled, isAdmin } from "@/lib/auth";

export const metadata = { title: "Painel - Connect-art" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  if (await isAdmin()) redirect("/admin");
  const { erro } = await searchParams;
  const enabled = adminEnabled();

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6">
      <h1 className="glow-text text-2xl font-extrabold">Painel Connect-art</h1>
      <p className="mt-2 text-muted">Área do administrador.</p>

      {!enabled && (
        <p role="alert" className="alert mt-6">
          O painel está desativado. Defina ADMIN_PASSWORD no arquivo .env.local e reinicie o servidor.
        </p>
      )}
      {erro === "senha" && <p role="alert" className="alert mt-6">Senha incorreta.</p>}

      <form action={loginAction} className="hud mt-6 space-y-4 p-6">
        <div>
          <label htmlFor="senha" className="font-semibold">Senha</label>
          <input id="senha" name="senha" type="password" required autoComplete="current-password" className="input mt-2" disabled={!enabled} />
        </div>
        <button type="submit" className="neon-btn w-full" disabled={!enabled}>Entrar</button>
      </form>
    </div>
  );
}
