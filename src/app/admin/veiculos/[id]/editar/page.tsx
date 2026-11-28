import { redirect, notFound } from "next/navigation";
import { isSupabaseConfigured, createServerSupabase } from "@/lib/supabase/server";
import { getVehicle } from "@/lib/vehicles";
import AdminTop from "@/components/admin/AdminTop";
import VehicleForm from "@/components/admin/VehicleForm";

export const dynamic = "force-dynamic";

export default async function EditarVeiculo({ params }: { params: { id: string } }) {
  if (!isSupabaseConfigured()) redirect("/admin");
  const sb = createServerSupabase();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/admin");

  const vehicle = await getVehicle(params.id);
  if (!vehicle) notFound();

  return (
    <>
      <AdminTop title="Editar veículo" />
      <div className="admin-wrap">
        <h2 style={{ marginBottom: "1rem" }}>
          {vehicle.marca} {vehicle.modelo}
        </h2>
        <VehicleForm vehicle={vehicle} />
      </div>
    </>
  );
}
