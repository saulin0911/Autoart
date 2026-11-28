"use client";
import { useState } from "react";
import { whatsappPrincipal } from "@/lib/sellers";

export default function TrocaForm() {
  const [tipo, setTipo] = useState("Carro");
  const [ano, setAno] = useState("");
  const [modelo, setModelo] = useState("");
  const [km, setKm] = useState("");
  const [valor, setValor] = useState("");
  const [troca, setTroca] = useState(true);

  function waHref() {
    let t = "Olá! Vim pelo site da AutoArt e quero vender/trocar meu veículo:\n\n";
    t += `🔧 Tipo: ${tipo}\n`;
    if (modelo) t += `🚘 Modelo: ${modelo}\n`;
    if (ano) t += `📅 Ano: ${ano}\n`;
    if (km) t += `🛣️ KM: ${km}\n`;
    if (valor) t += `💰 Valor desejado: ${valor}\n`;
    t += `🔁 Quero trocar: ${troca ? "sim" : "não"}\n\nPodem avaliar? Posso enviar fotos.`;
    return `https://wa.me/${whatsappPrincipal}?text=${encodeURIComponent(t)}`;
  }

  return (
    <div className="panel">
      <h3 style={{ fontSize: "1.15rem", marginBottom: ".3rem" }}>Informe seu veículo</h3>
      <p style={{ color: "var(--muted)", fontSize: ".86rem", marginBottom: "1rem" }}>
        Preencha e envie pelo WhatsApp — a equipe responde com a avaliação.
      </p>
      <div className="frow">
        <div style={{ flex: 1 }}>
          <label className="flabel">Tipo</label>
          <select className="fi" value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option>Carro</option>
            <option>Moto</option>
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label className="flabel">Ano</label>
          <input className="fi" value={ano} onChange={(e) => setAno(e.target.value)} placeholder="Ex.: 2019" />
        </div>
      </div>
      <label className="flabel">Marca e modelo</label>
      <input className="fi" value={modelo} onChange={(e) => setModelo(e.target.value)} placeholder="Ex.: Volkswagen Gol 1.0" />
      <div className="frow">
        <div style={{ flex: 1 }}>
          <label className="flabel">KM aproximado</label>
          <input className="fi" value={km} onChange={(e) => setKm(e.target.value)} placeholder="Ex.: 58.000" />
        </div>
        <div style={{ flex: 1 }}>
          <label className="flabel">Valor desejado</label>
          <input className="fi" value={valor} onChange={(e) => setValor(e.target.value)} placeholder="R$" />
        </div>
      </div>
      <label style={{ fontWeight: 500, color: "var(--muted)", fontSize: ".85rem", display: "flex", gap: ".5rem", alignItems: "center", margin: ".2rem 0 1rem" }}>
        <input type="checkbox" checked={troca} onChange={(e) => setTroca(e.target.checked)} style={{ accentColor: "var(--accent)" }} />
        Quero trocar por outro veículo da loja
      </label>
      <a className="btn btn-wa" style={{ width: "100%" }} href={waHref()} target="_blank" rel="noopener">
        Enviar para avaliação no WhatsApp
      </a>
      <small className="muted-s">
        Avaliação sem compromisso. O valor final é confirmado pela equipe após ver o veículo.
      </small>
    </div>
  );
}
