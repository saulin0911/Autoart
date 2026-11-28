"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IconWhats, IconHelp, IconClose } from "./icons";
import { whatsappPrincipal } from "@/lib/sellers";

const faq: [string, string][] = [
  ["Precisa de entrada para financiar?", "Depende da análise do banco e do seu perfil. Trabalhamos com os principais bancos e buscamos a melhor condição — fale com a equipe pelo WhatsApp para simular."],
  ["Vocês aceitam meu usado na troca?", "Sim! Avaliamos seu carro ou moto e ele entra como parte do pagamento. Aceitamos até veículo com financiamento em aberto."],
  ["Os veículos têm procedência e revisão?", "Sim. Trabalhamos com veículos selecionados e revisados, e prezamos pela transparência na negociação."],
  ["Posso agendar uma visita ou test drive?", "Claro. Chame um vendedor no WhatsApp e combine o melhor horário para conhecer o veículo pessoalmente."],
  ["Quais as formas de pagamento?", "À vista, cartão em até 21x e financiamento em até 60x (sujeito à análise de crédito). Também aceitamos seu usado na troca."],
];

export default function FloatingButtons() {
  const [faqOpen, setFaqOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setFaqOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = faqOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [faqOpen]);

  const waGeral = `https://wa.me/${whatsappPrincipal}?text=${encodeURIComponent(
    "Olá, vim pelo site da AutoArt e gostaria de mais informações."
  )}`;

  return (
    <>
      <button className="fab-help" aria-label="Dúvidas" onClick={() => setFaqOpen(true)}>
        <IconHelp />
      </button>
      <a className="fab" href={waGeral} target="_blank" rel="noopener" aria-label="WhatsApp">
        <IconWhats />
      </a>

      {faqOpen && (
        <div className="modal" onClick={(e) => e.target === e.currentTarget && setFaqOpen(false)}>
          <div className="sheet">
            <div className="sheet-top">
              <strong>Perguntas frequentes</strong>
              <div className="x" onClick={() => setFaqOpen(false)}>
                <IconClose width={18} height={18} />
              </div>
            </div>
            <div style={{ padding: "1.3rem", overflow: "auto" }}>
              <div className="faq" style={{ maxWidth: "none" }}>
                {faq.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
              <div className="faq-cta" style={{ marginTop: "1.1rem" }}>
                <div>
                  <div className="faq-cta-t">Ainda com dúvidas?</div>
                  <div className="faq-cta-s">Fale com um vendedor — a gente responde rapidinho.</div>
                </div>
                <Link className="btn btn-main" href="/contato" onClick={() => setFaqOpen(false)}>
                  Falar com um vendedor
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
