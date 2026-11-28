"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabase } from "@/lib/supabase/client";

export default function VehicleActions({
  id,
  status,
  destaque,
}: {
  id: string;
  status: string;
  destaque: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function update(fields: Record<string, unknown>) {
    setBusy(true);
    try {
      const sb = createBrowserSupabase();
      await sb.from("vehicles").update(fields).eq("id", id);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function excluir() {
    if (!confirm("Excluir este veículo? Esta ação não pode ser desfeita.")) return;
    setBusy(true);
    try {
      const sb = createBrowserSupabase();
      await sb.from("vehicles").delete().eq("id", id);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  const vendido = status === "vendido";

  return (
    <div style={{ display: "flex", gap: ".4rem", flexWrap: "wrap", marginTop: ".6rem" }}>
      <button className="btn btn-ghost btn-sm" disabled={busy} onClick={() => update({ status: vendido ? "disponivel" : "vendido" })}>
        {vendido ? "Marcar disponível" : "Marcar vendido"}
      </button>
      <button className="btn btn-ghost btn-sm" disabled={busy} onClick={() => update({ destaque: !destaque })}>
        {destaque ? "★ Em destaque" : "☆ Destacar"}
      </button>
      <button className="btn btn-ghost btn-sm" disabled={busy} onClick={excluir} style={{ color: "var(--danger)" }}>
        Excluir
      </button>
    </div>
  );
}
