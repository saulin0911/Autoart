import TrocaForm from "@/components/TrocaForm";
import { IconCheck } from "@/components/icons";

export const metadata = {
  title: "Compra & Troca | AutoArt Multimarcas",
  description: "Vendemos, compramos e trocamos seu carro ou moto. Avaliação justa e pagamento rápido em Baependi/MG.",
};

export default function CompraTrocaPage() {
  return (
    <>
      <div className="wrap pagehead">
        <div className="crumb">Início / Compra &amp; Troca</div>
        <h1>Compra &amp; Troca</h1>
        <p>
          Quer vender ou trocar seu carro ou moto? Informe os dados abaixo. Fazemos avaliação justa e
          pagamento rápido — aceitamos veículo com financiamento em aberto.
        </p>
      </div>
      <section className="section" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap two">
          <div>
            <ul className="feature-list">
              <li><IconCheck className="chk" />Avaliação justa do seu seminovo</li>
              <li><IconCheck className="chk" />Pagamento rápido</li>
              <li><IconCheck className="chk" />Aceitamos veículo financiado</li>
              <li><IconCheck className="chk" />Seu usado entra como entrada na troca</li>
            </ul>
            <div className="panel" style={{ marginTop: "1.4rem" }}>
              <h3 style={{ fontSize: "1rem", marginBottom: ".5rem" }}>📸 Fotos agilizam a avaliação</h3>
              <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>
                Depois de enviar os dados, mande pelo WhatsApp fotos do veículo (frente, traseira,
                lateral e painel). Assim a equipe te passa uma avaliação mais precisa.
              </p>
            </div>
          </div>
          <TrocaForm />
        </div>
      </section>
    </>
  );
}
