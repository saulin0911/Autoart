import { redirect } from "next/navigation";
import { isSupabaseConfigured, createServerSupabase } from "@/lib/supabase/server";
import LoginForm from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="admin-wrap">
        <div className="notice">
          <strong>Supabase ainda não configurado.</strong>
          <br />
          Crie um projeto em supabase.com, defina <code>NEXT_PUBLIC_SUPABASE_URL</code> e{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> no arquivo <code>.env.local</code> e rode o SQL
          em <code>supabase/schema.sql</code>. Depois crie o usuário da equipe em Authentication &gt;
          Users. (Veja o README.)
        </div>
      </div>
    );
  }

  const sb = createServerSupabase();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (user) redirect("/admin/veiculos");
  return <LoginForm />;
}
