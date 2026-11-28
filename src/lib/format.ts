import type { Vehicle, Body } from "./types";

export function brl(n: number): string {
  return "R$ " + n.toLocaleString("pt-BR");
}

export function kmFmt(n: number): string {
  return n.toLocaleString("pt-BR") + " km";
}

export const statusLabel: Record<Vehicle["status"], string> = {
  disponivel: "Disponível",
  reservado: "Reservado",
  vendido: "Vendido",
};

export const statusClass: Record<Vehicle["status"], string> = {
  disponivel: "ok",
  reservado: "res",
  vendido: "sold",
};

export const bodyLabelMap: Record<Body, string> = {
  hatch: "Hatch",
  sedan: "Sedã",
  suv: "SUV",
  pickup: "Picape",
  moto: "Moto",
};

export function bodyLabel(v: Vehicle): string {
  if (v.tipo === "moto") return "Moto";
  return bodyLabelMap[v.body] || "Carro";
}

export function bodyIconId(v: Vehicle): string {
  if (v.tipo === "moto") return "#i-moto";
  const m: Record<string, string> = {
    hatch: "#i-hatch",
    sedan: "#i-car",
    suv: "#i-suv",
    pickup: "#i-pickup",
  };
  return m[v.body] || "#i-car";
}

export function capaFoto(v: Vehicle): string | null {
  if (!v.fotos || v.fotos.length === 0) return null;
  const capa = v.fotos.find((f) => f.capa);
  return (capa || v.fotos[0]).url || null;
}

export function fullName(v: Vehicle): string {
  return `${v.marca} ${v.modelo} ${v.versao}`.trim();
}

export function waInteresse(v: Vehicle, whatsapp: string): string {
  const t =
    `Olá! Vim pelo site da AutoArt e tenho interesse neste veículo:\n\n` +
    `${fullName(v)}\nAno ${v.ano} · ${kmFmt(v.km)}\n` +
    `${v.status === "vendido" ? "" : brl(v.preco)}\n\nAinda está disponível?`;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(t)}`;
}
