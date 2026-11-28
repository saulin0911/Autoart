"use client";
import { useMemo, useState } from "react";
import VehicleCard from "./VehicleCard";
import { IconCar, IconMoto, IconSuv, IconSearch } from "./icons";
import type { Vehicle } from "@/lib/types";
import { fullName } from "@/lib/format";

export interface InitialFilters {
  tipo?: "all" | "carro" | "moto";
  suv?: boolean;
  cambio?: string;
  maxPrice?: number;
  q?: string;
}

type Cat = "all" | "carro" | "moto" | "suv" | "auto" | "manual" | "ate20";

export default function CatalogClient({
  vehicles,
  initial,
}: {
  vehicles: Vehicle[];
  initial: InitialFilters;
}) {
  const [tipo, setTipo] = useState<"all" | "carro" | "moto">(initial.tipo || "all");
  const [suv, setSuv] = useState<boolean>(!!initial.suv);
  const [maxPrice, setMaxPrice] = useState<number>(initial.maxPrice || 0);
  const [marca, setMarca] = useState("");
  const [preco, setPreco] = useState("");
  const [cambio, setCambio] = useState(initial.cambio || "");
  const [comb, setComb] = useState("");
  const [sort, setSort] = useState("recentes");
  const [q, setQ] = useState(initial.q || "");
  const [open, setOpen] = useState(false);

  const marcas = useMemo(() => {
    const set = new Set(
      vehicles.filter((v) => tipo === "all" || v.tipo === tipo).map((v) => v.marca)
    );
    return Array.from(set).sort();
  }, [vehicles, tipo]);

  const list = useMemo(() => {
    const out = vehicles.filter((v) => {
      if (tipo !== "all" && v.tipo !== tipo) return false;
      if (suv && v.body !== "suv") return false;
      if (maxPrice && (v.preco <= 0 || v.preco > maxPrice)) return false;
      if (marca && v.marca !== marca) return false;
      if (cambio && v.cambio !== cambio) return false;
      if (comb && v.combustivel !== comb) return false;
      if (preco) {
        const [a, b] = preco.split("-").map(Number);
        if (v.preco < a || v.preco > b) return false;
      }
      if (q && !fullName(v).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    if (sort === "menor") out.sort((a, b) => a.preco - b.preco);
    else if (sort === "maior") out.sort((a, b) => b.preco - a.preco);
    else if (sort === "km") out.sort((a, b) => a.km - b.km);
    else out.sort((a, b) => b.ano - a.ano);
    return out;
  }, [vehicles, tipo, suv, maxPrice, marca, cambio, comb, preco, q, sort]);

  function applyQuick(k: Cat) {
    setSuv(false); setMaxPrice(0); setCambio(""); setPreco(""); setMarca(""); setQ("");
    if (k === "carro") setTipo("carro");
    else if (k === "moto") setTipo("moto");
    else if (k === "suv") { setTipo("carro"); setSuv(true); }
    else if (k === "auto") { setTipo("all"); setCambio("Automático"); }
    else if (k === "manual") { setTipo("all"); setCambio("Manual"); }
    else if (k === "ate20") { setTipo("all"); setMaxPrice(20000); }
    else setTipo("all");
  }

  function clearFilters() {
    setMarca(""); setPreco(""); setCambio(""); setComb(""); setQ(""); setSuv(false); setMaxPrice(0);
  }

  const chipActive = (k: Cat) => {
    if (k === "all") return tipo === "all" && !suv && !maxPrice && !cambio;
    if (k === "carro") return tipo === "carro" && !suv;
    if (k === "moto") return tipo === "moto";
    if (k === "suv") return suv;
    if (k === "auto") return cambio === "Automático";
    if (k === "manual") return cambio === "Manual";
    if (k === "ate20") return maxPrice === 20000;
    return false;
  };

  const chips: [Cat, string, React.ReactNode][] = [
    ["all", "Todos", null],
    ["carro", "Carros", <IconCar key="c" />],
    ["moto", "Motos", <IconMoto key="m" />],
    ["suv", "SUVs", <IconSuv key="s" />],
    ["auto", "Automáticos", null],
    ["manual", "Manual", null],
    ["ate20", "Até R$ 20 mil", null],
  ];

  return (
    <>
      <div className="chips">
        {chips.map(([k, label, icon]) => (
          <button key={k} className={"chip" + (chipActive(k) ? " active" : "")} onClick={() => applyQuick(k)}>
            {icon}
            {label}
          </button>
        ))}
      </div>

      <button className="btn btn-ghost btn-sm mobile-filter" style={{ marginBottom: "1rem" }} onClick={() => setOpen((o) => !o)}>
        Mais filtros ▾
      </button>

      <div className="catalog">
        <aside className={"filters" + (open ? " open" : "")}>
          <h3>Filtros <button className="clear" onClick={clearFilters}>Limpar</button></h3>
          <div className="catsearch">
            <IconSearch width={16} height={16} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar marca/modelo" />
          </div>
          <div className="fgroup">
            <label>Marca</label>
            <select value={marca} onChange={(e) => setMarca(e.target.value)}>
              <option value="">Todas</option>
              {marcas.map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div className="fgroup">
            <label>Faixa de preço</label>
            <select value={preco} onChange={(e) => { setPreco(e.target.value); setMaxPrice(0); }}>
              <option value="">Qualquer</option>
              <option value="0-15000">Até R$ 15 mil</option>
              <option value="15000-30000">R$ 15–30 mil</option>
              <option value="30000-60000">R$ 30–60 mil</option>
              <option value="60000-999999999">Acima de R$ 60 mil</option>
            </select>
          </div>
          <div className="fgroup">
            <label>Câmbio</label>
            <select value={cambio} onChange={(e) => setCambio(e.target.value)}>
              <option value="">Qualquer</option>
              <option>Manual</option>
              <option>Automático</option>
            </select>
          </div>
          <div className="fgroup">
            <label>Combustível</label>
            <select value={comb} onChange={(e) => setComb(e.target.value)}>
              <option value="">Qualquer</option>
              <option>Flex</option>
              <option>Gasolina</option>
              <option>Diesel</option>
            </select>
          </div>
        </aside>

        <div>
          <div className="result-bar">
            <span className="count"><b>{list.length}</b> veículos encontrados</span>
            <div className="sortsel">
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="recentes">Mais recentes</option>
                <option value="menor">Menor preço</option>
                <option value="maior">Maior preço</option>
                <option value="km">Menor km</option>
              </select>
            </div>
          </div>
          {list.length ? (
            <div className="grid">
              {list.map((v) => <VehicleCard key={v.id} v={v} />)}
            </div>
          ) : (
            <p style={{ color: "var(--muted)", padding: "2rem 0" }}>
              Nenhum veículo com esses filtros. <a style={{ color: "var(--accent-text)" }} href="/contato">Fale com a gente</a>.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
