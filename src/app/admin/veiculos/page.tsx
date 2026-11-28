import Link from "next/link";
import { redirect } from "next/navigation";
import { isSupabaseConfigured, createServerSupabase } from "@/lib/supabase/server";
import SignOutButton from "@/components/admin/SignOutButton";
import VehicleActions from "@/components/admin/VehicleActions";
import { brl, statusLabel, statusClass } from "@/lib/format";

export const dynamic = "force-dynamic";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default async function AdminVeiculos() {
  if (!isSupabaseConfigured()) redirect("/admin");
  const sb = createServerSupabase();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/admin");

  const { data } = await sb
    .from("vehicles")
    .select("*, vehicle_photos(url,capa)")
    .order("created_at", { ascending: false });
  const vehicles: any[] = data || [];

  return (
    <>
      <div className="admin-top">
        <div style={{ display: "flex", alignItems: "center", gap: ".7rem" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo" src="/autoart-logo.png" alt="AutoArt" />
          <strong style={{ fontFamily: "var(--display),sans-serif" }}>Painel · Estoque</strong>
        </div>
        <div style={{ display: "flex", gap: ".6rem", alignItems: "center" }}>
          <Link href="/admin/veiculos/novo" className="btn btn-main btn-sm">+ Novo veículo</Link>
          <SignOutButton />
        </div>
      </div>

      <div className="admin-wrap">
        <h2 style={{ marginBottom: "1rem" }}>Estoque ({vehicles.length})</h2>
        {vehicles.length === 0 && (
          <div className="notice">Nenhum veículo cadastrado ainda. Clique em “+ Novo veículo”.</div>
        )}
        <div className="admin-grid">
          {vehicles.map((v) => {
            const foto = (v.vehicle_photos || []).find((f: any) => f.capa) || (v.vehicle_photos || [])[0];
            return (
              <div key={v.id} className="info-card" style={{ padding: "1rem" }}>
                <div style={{ display: "flex", gap: ".8rem", alignItems: "center" }}>
                  <div style={{ width: 64, height: 48, borderRadius: 8, background: "var(--surface-2)", overflow: "hidden", flex: "none", display: "grid", placeItems: "center" }}>
                    {foto ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={foto.url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                      <span style={{ fontSize: ".6rem", color: "var(--muted-2)" }}>sem foto</span>
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontFamily: "var(--display),sans-serif" }}>
                      {v.marca} {v.modelo} {v.destaque ? "★" : ""}
                    </div>
                    <div style={{ color: "var(--muted)", fontSize: ".82rem" }}>
                      {v.ano} · {v.preco > 0 ? brl(Number(v.preco)) : "—"}
                    </div>
                    <span className={"badge-status " + statusClass[v.status as keyof typeof statusClass]}>
                      {statusLabel[v.status as keyof typeof statusLabel]}
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: ".4rem", marginTop: ".6rem" }}>
                  <Link href={`/admin/veiculos/${v.id}/editar`} className="btn btn-main btn-sm">Editar</Link>
                </div>
                <VehicleActions id={v.id} status={v.status} destaque={!!v.destaque} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
