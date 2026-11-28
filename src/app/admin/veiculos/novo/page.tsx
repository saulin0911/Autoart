import { redirect } from "next/navigation";
import { isSupabaseConfigured, createServerSupabase } from "@/lib/supabase/server";
import AdminTop from "@/components/admin/AdminTop";
import VehicleForm from "@/components/admin/VehicleForm";

export const dynamic = "force-dynamic";

export default async function NovoVeiculo() {
  if (!isSupabaseConfigured()) redirect("/admin");
  const sb = createServerSupabase();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/admin");

  return (
    <>
      <AdminTop title="Novo veículo" />
      <div className="admin-wrap">
        <h2 style={{ marginBottom: "1rem" }}>Cadastrar veículo</h2>
        <VehicleForm vehicle={null} />
      </div>
    </>
  );
}
