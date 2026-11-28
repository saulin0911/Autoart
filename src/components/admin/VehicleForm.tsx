"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabase } from "@/lib/supabase/client";
import type { Vehicle, Foto } from "@/lib/types";

const CAMBIOS = ["Manual", "Automático"];
const COMBS = ["Flex", "Gasolina", "Diesel", "Elétrico"];
const BODIES: [string, string][] = [
  ["hatch", "Hatch"],
  ["sedan", "Sedã"],
  ["suv", "SUV"],
  ["pickup", "Picape"],
  ["moto", "Moto"],
];
const STATUS: [string, string][] = [
  ["disponivel", "Disponível"],
  ["reservado", "Reservado"],
  ["vendido", "Vendido"],
];

export default function VehicleForm({ vehicle }: { vehicle: Vehicle | null }) {
  const router = useRouter();
  const editing = !!vehicle;
  const [f, setF] = useState({
    tipo: vehicle?.tipo || "carro",
    marca: vehicle?.marca || "",
    modelo: vehicle?.modelo || "",
    versao: vehicle?.versao || "",
    ano: vehicle?.ano ? String(vehicle.ano) : "",
    km: vehicle?.km ? String(vehicle.km) : "",
    preco: vehicle?.preco ? String(vehicle.preco) : "",
    cambio: vehicle?.cambio || "Manual",
    combustivel: vehicle?.combustivel || "Flex",
    cor: vehicle?.cor || "",
    body: vehicle?.body || "hatch",
    status: vehicle?.status || "disponivel",
    destaque: vehicle?.destaque || false,
    descricao: vehicle?.descricao || "",
  });
  const [fotos, setFotos] = useState<Foto[]>(vehicle?.fotos || []);
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const set = (k: string, v: unknown) => setF((p) => ({ ...p, [k]: v }) as typeof p);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!f.marca || !f.modelo || !f.ano) {
      setErr("Preencha marca, modelo e ano.");
      return;
    }
    setSaving(true);
    try {
      const sb = createBrowserSupabase();
      const payload = {
        tipo: f.tipo,
        marca: f.marca.trim(),
        modelo: f.modelo.trim(),
        versao: f.versao.trim(),
        ano: Number(f.ano) || 0,
        km: Number(f.km) || 0,
        preco: Number(f.preco) || 0,
        cambio: f.cambio,
        combustivel: f.combustivel,
        cor: f.cor.trim(),
        body: f.tipo === "moto" ? "moto" : f.body,
        status: f.status,
        destaque: f.destaque,
        descricao: f.descricao.trim(),
      };
      if (editing) {
        const { error } = await sb.from("vehicles").update(payload).eq("id", vehicle!.id);
        if (error) throw error;
        router.refresh();
        setErr("");
        alert("Alterações salvas!");
      } else {
        const { data, error } = await sb.from("vehicles").insert(payload).select("id").single();
        if (error) throw error;
        router.push(`/admin/veiculos/${data!.id}/editar`);
        router.refresh();
      }
    } catch {
      setErr("Erro ao salvar. Verifique os dados e sua conexão.");
    } finally {
      setSaving(false);
    }
  }

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!vehicle) return;
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      const sb = createBrowserSupabase();
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const ext = file.name.split(".").pop() || "jpg";
        const path = `${vehicle.id}/${Date.now()}-${i}.${ext}`;
        const up = await sb.storage.from("veiculos").upload(path, file, { upsert: true });
        if (up.error) throw up.error;
        const url = sb.storage.from("veiculos").getPublicUrl(path).data.publicUrl;
        const capa = fotos.length === 0 && i === 0;
        const { error } = await sb
          .from("vehicle_photos")
          .insert({ vehicle_id: vehicle.id, url, ordem: fotos.length + i, capa });
        if (error) throw error;
      }
      router.refresh();
      // Atualiza a lista local recarregando a página de edição
      window.location.reload();
    } catch {
      setErr("Erro ao enviar foto(s).");
    } finally {
      setUploading(false);
    }
  }

  async function definirCapa(url: string) {
    if (!vehicle) return;
    const sb = createBrowserSupabase();
    await sb.from("vehicle_photos").update({ capa: false }).eq("vehicle_id", vehicle.id);
    await sb.from("vehicle_photos").update({ capa: true }).eq("vehicle_id", vehicle.id).eq("url", url);
    setFotos((p) => p.map((ft) => ({ ...ft, capa: ft.url === url })));
    router.refresh();
  }

  async function excluirFoto(url: string) {
    if (!vehicle) return;
    const sb = createBrowserSupabase();
    await sb.from("vehicle_photos").delete().eq("vehicle_id", vehicle.id).eq("url", url);
    setFotos((p) => p.filter((ft) => ft.url !== url));
    router.refresh();
  }

  return (
    <form className="panel" onSubmit={salvar}>
      {err && <div className="alert">{err}</div>}

      <div className="frow">
        <div style={{ flex: 1 }}>
          <label className="flabel">Tipo</label>
          <select className="fi" value={f.tipo} onChange={(e) => set("tipo", e.target.value)}>
            <option value="carro">Carro</option>
            <option value="moto">Moto</option>
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label className="flabel">Carroceria</label>
          <select className="fi" value={f.body} onChange={(e) => set("body", e.target.value)} disabled={f.tipo === "moto"}>
            {BODIES.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="frow">
        <div style={{ flex: 1 }}>
          <label className="flabel">Marca *</label>
          <input className="fi" value={f.marca} onChange={(e) => set("marca", e.target.value)} placeholder="Ex.: Honda" />
        </div>
        <div style={{ flex: 1 }}>
          <label className="flabel">Modelo *</label>
          <input className="fi" value={f.modelo} onChange={(e) => set("modelo", e.target.value)} placeholder="Ex.: CG Titan 160" />
        </div>
      </div>

      <label className="flabel">Versão</label>
      <input className="fi" value={f.versao} onChange={(e) => set("versao", e.target.value)} placeholder="Ex.: 1.0 Flex / 160cc" />

      <div className="frow">
        <div style={{ flex: 1 }}>
          <label className="flabel">Ano *</label>
          <input className="fi" type="number" value={f.ano} onChange={(e) => set("ano", e.target.value)} placeholder="2022" />
        </div>
        <div style={{ flex: 1 }}>
          <label className="flabel">KM</label>
          <input className="fi" type="number" value={f.km} onChange={(e) => set("km", e.target.value)} placeholder="35000" />
        </div>
        <div style={{ flex: 1 }}>
          <label className="flabel">Preço (R$)</label>
          <input className="fi" type="number" value={f.preco} onChange={(e) => set("preco", e.target.value)} placeholder="74900" />
        </div>
      </div>

      <div className="frow">
        <div style={{ flex: 1 }}>
          <label className="flabel">Câmbio</label>
          <select className="fi" value={f.cambio} onChange={(e) => set("cambio", e.target.value)}>
            {CAMBIOS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label className="flabel">Combustível</label>
          <select className="fi" value={f.combustivel} onChange={(e) => set("combustivel", e.target.value)}>
            {COMBS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label className="flabel">Cor</label>
          <input className="fi" value={f.cor} onChange={(e) => set("cor", e.target.value)} placeholder="Prata" />
        </div>
      </div>

      <div className="frow">
        <div style={{ flex: 1 }}>
          <label className="flabel">Status</label>
          <select className="fi" value={f.status} onChange={(e) => set("status", e.target.value)}>
            {STATUS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <label style={{ flex: 1, display: "flex", alignItems: "center", gap: ".5rem", marginTop: "1.6rem", fontWeight: 500 }}>
          <input type="checkbox" checked={f.destaque} onChange={(e) => set("destaque", e.target.checked)} style={{ accentColor: "var(--accent)" }} />
          Destacar na página inicial
        </label>
      </div>

      <label className="flabel">Descrição</label>
      <textarea className="fi" rows={3} value={f.descricao} onChange={(e) => set("descricao", e.target.value)} placeholder="Detalhes do veículo, opcionais, estado..." />

      {/* FOTOS (apenas na edição) */}
      {editing ? (
        <div style={{ marginTop: ".5rem", marginBottom: "1rem" }}>
          <label className="flabel">Fotos</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(110px,1fr))", gap: ".6rem", marginBottom: ".7rem" }}>
            {fotos.map((ft) => (
              <div key={ft.url} style={{ border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden", background: "var(--surface-2)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ft.url} alt="" style={{ width: "100%", height: 80, objectFit: "cover" }} />
                <div style={{ display: "flex", gap: ".2rem", padding: ".3rem" }}>
                  <button type="button" className="btn btn-ghost btn-sm" style={{ flex: 1, padding: ".3rem", fontSize: ".7rem" }} onClick={() => definirCapa(ft.url)}>
                    {ft.capa ? "★ Capa" : "Capa"}
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" style={{ padding: ".3rem", fontSize: ".7rem", color: "var(--danger)" }} onClick={() => excluirFoto(ft.url)}>
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
          <input type="file" accept="image/*" multiple onChange={onUpload} disabled={uploading} />
          {uploading && <div className="muted-s">Enviando fotos...</div>}
        </div>
      ) : (
        <div className="notice" style={{ margin: ".5rem 0 1rem" }}>
          Salve o veículo primeiro para adicionar as fotos.
        </div>
      )}

      <div style={{ display: "flex", gap: ".6rem" }}>
        <button className="btn btn-main" disabled={saving}>
          {saving ? "Salvando..." : editing ? "Salvar alterações" : "Cadastrar veículo"}
        </button>
        <a className="btn btn-ghost" href="/admin/veiculos">Voltar</a>
      </div>
    </form>
  );
}
