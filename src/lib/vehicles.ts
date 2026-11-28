import { createServerSupabase, isSupabaseConfigured } from "./supabase/server";
import { seedVehicles } from "./seed";
import type { Vehicle, Foto } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapRow(r: any): Vehicle {
  const fotos: Foto[] = (r.vehicle_photos || [])
    .map((f: any) => ({ url: f.url, ordem: f.ordem ?? 0, capa: !!f.capa }))
    .sort((a: Foto, b: Foto) => (b.capa ? 1 : 0) - (a.capa ? 1 : 0) || (a.ordem! - b.ordem!));
  return {
    id: String(r.id),
    tipo: r.tipo,
    marca: r.marca,
    modelo: r.modelo,
    versao: r.versao || "",
    ano: r.ano,
    km: r.km ?? 0,
    cambio: r.cambio || "",
    combustivel: r.combustivel || "",
    cor: r.cor || "",
    preco: Number(r.preco) || 0,
    body: r.body || (r.tipo === "moto" ? "moto" : "hatch"),
    status: r.status || "disponivel",
    destaque: !!r.destaque,
    descricao: r.descricao || "",
    fotos,
  };
}

const SELECT = "*, vehicle_photos(url,ordem,capa)";

export async function getVehicles(): Promise<Vehicle[]> {
  if (!isSupabaseConfigured()) return seedVehicles;
  try {
    const sb = createServerSupabase();
    const { data, error } = await sb
      .from("vehicles")
      .select(SELECT)
      .order("destaque", { ascending: false })
      .order("created_at", { ascending: false });
    if (error || !data) return seedVehicles;
    return data.map(mapRow);
  } catch {
    return seedVehicles;
  }
}

export async function getVehicle(id: string): Promise<Vehicle | null> {
  if (!isSupabaseConfigured()) {
    return seedVehicles.find((v) => v.id === id) || null;
  }
  try {
    const sb = createServerSupabase();
    const { data, error } = await sb.from("vehicles").select(SELECT).eq("id", id).single();
    if (error || !data) return null;
    return mapRow(data);
  } catch {
    return seedVehicles.find((v) => v.id === id) || null;
  }
}

export async function getDestaques(limit = 3): Promise<Vehicle[]> {
  const all = await getVehicles();
  return all.filter((v) => v.destaque && v.status !== "vendido").slice(0, limit);
}
