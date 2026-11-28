import Link from "next/link";
import { notFound } from "next/navigation";
import { getVehicle, getVehicles } from "@/lib/vehicles";
import { BodyIcon } from "@/components/icons";
import {
  brl, kmFmt, bodyIconId, bodyLabel, statusLabel, fullName, waInteresse,
} from "@/lib/format";
import { sellers } from "@/lib/sellers";

export async function generateMetadata({ params }: { params: { id: string } }) {
  const v = await getVehicle(params.id);
  if (!v) return { title: "Veículo não encontrado | AutoArt" };
  return {
    title: `${fullName(v)} | AutoArt Multimarcas`,
    description: `${fullName(v)}, ${v.ano}, ${kmFmt(v.km)}. ${v.status !== "vendido" ? brl(v.preco) : ""}`.trim(),
  };
}

export default async function VeiculoPage({ params }: { params: { id: string } }) {
  const v = await getVehicle(params.id);
  if (!v) notFound();

  const fotos = v.fotos || [];
  const capa = fotos.find((f) => f.capa) || fotos[0] || null;
  const wa = waInteresse(v, sellers[0].whatsapp);
  const ficha: [string, string][] = [
    ["Ano", String(v.ano)],
    ["KM", kmFmt(v.km)],
    ["Câmbio", v.cambio],
    ["Combustível", v.combustivel],
    ["Cor", v.cor],
    ["Carroceria", bodyLabel(v)],
  ];

  return (
    <>
      <div className="wrap pagehead">
        <div className="crumb">
          <Link href="/catalogo">Catálogo</Link> / {v.marca} {v.modelo}
        </div>
      </div>
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap vdetail">
          <div className="gallery">
            <div className="main">
              {capa ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={capa.url} alt={fullName(v)} />
              ) : (
                <>
                  <BodyIcon id={bodyIconId(v)} />
                  <span className="ph-label">Foto do veículo</span>
                </>
              )}
            </div>
            <div className="thumbs">
              {fotos.length > 1
                ? fotos.slice(0, 4).map((f, i) => (
                    <div key={i}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={f.url} alt={`${fullName(v)} ${i + 1}`} />
                    </div>
                  ))
                : [0, 1, 2, 3].map((i) => (
                    <div key={i}>
                      <BodyIcon id={bodyIconId(v)} />
                    </div>
                  ))}
            </div>
          </div>

          <div className="detail">
            <span className="dbrand">{v.marca}</span>
            <h1>{v.modelo} {v.versao}</h1>
            <div className="dprice">{v.status === "vendido" ? "Vendido" : brl(v.preco)}</div>
            <div className="ficha">
              {ficha.map(([k, val]) => (
                <div key={k}><span>{k}</span><b>{val}</b></div>
              ))}
            </div>
            <p className="desc">
              {v.descricao ||
                `${fullName(v)}, ${v.ano}, ${v.cor.toLowerCase()}, com ${kmFmt(v.km)}. Revisado e pronto para transferência. Aceitamos troca e financiamento.`}
            </p>
            <div className="dactions">
              {v.status !== "vendido" && (
                <a className="btn btn-wa" href={wa} target="_blank" rel="noopener">Tenho interesse</a>
              )}
              <Link className="btn btn-ghost" href={`/financiamento?veiculo=${v.id}`}>Simular financiamento</Link>
            </div>
            <p className="muted-s" style={{ marginTop: "1rem" }}>
              Status: {statusLabel[v.status]}. Fotos e preço podem ser confirmados com o vendedor pelo WhatsApp.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export async function generateStaticParams() {
  // Pré-gera as páginas dos veículos de exemplo; com Supabase, geradas sob demanda.
  try {
    const vs = await getVehicles();
    return vs.slice(0, 50).map((v) => ({ id: v.id }));
  } catch {
    return [];
  }
}
