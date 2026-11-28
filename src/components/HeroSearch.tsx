"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconCar, IconMoto, IconSearch } from "./icons";

export default function HeroSearch() {
  const router = useRouter();
  const [tipo, setTipo] = useState<"all" | "carro" | "moto">("all");
  const [q, setQ] = useState("");

  function buscar() {
    const p = new URLSearchParams();
    if (tipo !== "all") p.set("tipo", tipo);
    if (q.trim()) p.set("q", q.trim());
    const qs = p.toString();
    router.push("/catalogo" + (qs ? `?${qs}` : ""));
  }

  return (
    <div className="searchbar">
      <div className="type-toggle">
        <button className={tipo === "all" ? "active" : ""} onClick={() => setTipo("all")}>
          Todos
        </button>
        <button className={tipo === "carro" ? "active" : ""} onClick={() => setTipo("carro")}>
          <IconCar width={16} height={16} />
          Carros
        </button>
        <button className={tipo === "moto" ? "active" : ""} onClick={() => setTipo("moto")}>
          <IconMoto width={16} height={16} />
          Motos
        </button>
      </div>
      <div className="field">
        <IconSearch width={18} height={18} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && buscar()}
          placeholder="Busque por marca ou modelo (ex.: Honda, Strada...)"
        />
      </div>
      <button className="btn btn-main" onClick={buscar}>
        Buscar
      </button>
    </div>
  );
}
