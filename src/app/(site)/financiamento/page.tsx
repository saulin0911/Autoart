import FinanceForm from "@/components/FinanceForm";
import { IconCheck } from "@/components/icons";
import { getVehicle } from "@/lib/vehicles";

export const metadata = {
  title: "Financiamento | AutoArt Multimarcas",
  description: "Financiamento em até 60x e cartão em até 21x. Solicite sua simulação sem compromisso.",
};

export default async function FinanciamentoPage({
  searchParams,
}: {
  searchParams: { veiculo?: string };
}) {
  const vehicle = searchParams.veiculo ? await getVehicle(searchParams.veiculo) : null;

  return (
    <>
      <section className="section" style={{ paddingTop: "calc(env(safe-area-inset-top,0px) + 110px)" }}>
        <div className="wrap two" style={{ alignItems: "start" }}>
          <div>
            <div className="crumb">Início / Financiamento</div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.7rem)", marginBottom: ".6rem" }}>Financiamento</h1>
            <p style={{ color: "var(--muted)", marginBottom: "1.4rem", maxWidth: "46ch" }}>
              Trabalhamos com os principais bancos. Conte o que você procura e a equipe retorna com as
              condições e a melhor parcela para o seu perfil — sem surpresa com juros.
            </p>
            <ul className="feature-list">
              <li><IconCheck className="chk" />Até 60x no financiamento</li>
              <li><IconCheck className="chk" />Até 21x no cartão de crédito</li>
              <li><IconCheck className="chk" />Seu usado entra na troca, mesmo financiado</li>
              <li><IconCheck className="chk" />Aprovação ágil com os principais bancos</li>
            </ul>
            <div className="steps" style={{ gridTemplateColumns: "1fr", marginTop: "1.4rem" }}>
              <div className="step"><div className="n">1</div><h3>Escolha o veículo</h3><p>No catálogo ou com a ajuda de um vendedor.</p></div>
              <div className="step"><div className="n">2</div><h3>Envie seus dados</h3><p>Pelo WhatsApp, com o veículo e o prazo desejado.</p></div>
              <div className="step"><div className="n">3</div><h3>Receba as condições</h3><p>A equipe consulta os bancos e retorna com a proposta.</p></div>
            </div>
          </div>
          <FinanceForm vehicle={vehicle} />
        </div>
      </section>
    </>
  );
}
