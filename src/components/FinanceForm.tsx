"use client";
import { useState } from "react";
import type { Vehicle } from "@/lib/types";
import { brl, kmFmt, fullName } from "@/lib/format";
import { IconCar, IconClose } from "./icons";
import { whatsappPrincipal } from "@/lib/sellers";

export default function FinanceForm({ vehicle }: { vehicle: Vehicle | null }) {
  const [finV, setFinV] = useState<Vehicle | null>(vehicle);
  const [carro, setCarro] = useState("");
  const [valor, setValor] = useState("");
  const [entrada, setEntrada] = useState("");
  const [prazo, setPrazo] = useState(60);
  const [troca, setTroca] = useState(false);

  const nomeVeiculo = finV ? fullName(finV) : carro;

  function waHref() {
    let t = "Olá! Vim pelo site da AutoArt e quero uma simulação de financiamento:\n\n";
    if (nomeVeiculo) t += `🚗 Veículo: ${nomeVeiculo}\n`;
    if (valor) t += `💰 Valor aproximado: ${valor}\n`;
    if (entrada) t += `💵 Entrada: ${entrada}\n`;
    t += `📆 Prazo desejado: ${prazo}x\n🔁 Troca: ${troca ? "sim, tenho veículo" : "não"}\n\nPodem me passar as condições?`;
    return `https://wa.me/${whatsappPrincipal}?text=${encodeURIComponent(t)}`;
  }

  return (
    <div className="panel">
      <h3 style={{ fontSize: "1.15rem", marginBottom: ".3rem" }}>Solicite sua simulação</h3>
      <p style={{ color: "var(--muted)", fontSize: ".86rem", marginBottom: "1rem" }}>
        Preencha e envie pelo WhatsApp. A equipe retorna com as condições para o seu perfil.
      </p>

      {finV ? (
        <div className="fin-sel">
          <div className="fin-sel-ic"><IconCar /></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="fin-sel-eyebrow">Simulando para</div>
            <div className="fin-sel-name">{fullName(finV)}</div>
            <div className="fin-sel-meta">
              {finV.ano} · {kmFmt(finV.km)}{finV.preco > 0 ? ` · ${brl(finV.preco)}` : ""}
            </div>
          </div>
          <button className="fin-sel-x" aria-label="Escolher outro veículo" onClick={() => setFinV(null)}>
            <IconClose width={16} height={16} />
          </button>
        </div>
      ) : (
        <div>
          <label className="flabel">Veículo de interesse</label>
          <input className="fi" value={carro} onChange={(e) => setCarro(e.target.value)} placeholder="Ex.: Honda CG Titan 160" />
        </div>
      )}

      <div className="frow">
        <div style={{ flex: 1 }}>
          <label className="flabel">Valor aproximado</label>
          <input className="fi" value={valor} onChange={(e) => setValor(e.target.value)} placeholder="R$" />
        </div>
        <div style={{ flex: 1 }}>
          <label className="flabel">Entrada (se tiver)</label>
          <input className="fi" value={entrada} onChange={(e) => setEntrada(e.target.value)} placeholder="R$" />
        </div>
      </div>

      <label className="flabel">Prazo desejado</label>
      <div className="prazos">
        {[24, 36, 48, 60].map((p) => (
          <button key={p} className={prazo === p ? "active" : ""} onClick={() => setPrazo(p)}>{p}x</button>
        ))}
      </div>

      <label style={{ fontWeight: 500, color: "var(--muted)", fontSize: ".85rem", display: "flex", gap: ".5rem", alignItems: "center", margin: ".2rem 0 1rem" }}>
        <input type="checkbox" checked={troca} onChange={(e) => setTroca(e.target.checked)} style={{ accentColor: "var(--accent)" }} />
        Tenho um veículo para dar na troca
      </label>

      <a className="btn btn-wa" style={{ width: "100%" }} href={waHref()} target="_blank" rel="noopener">
        Enviar pedido no WhatsApp
      </a>
      <small className="muted-s">
        Sem compromisso. As condições e parcelas são informadas pela equipe conforme a análise de crédito do banco.
      </small>
    </div>
  );
}
