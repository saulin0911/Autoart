import { IconPin, IconClock, IconInstagram } from "@/components/icons";
import { sellers, loja } from "@/lib/sellers";

export const metadata = {
  title: "Contato | AutoArt Multimarcas",
  description: "Fale com a AutoArt Multimarcas em Baependi/MG pelo WhatsApp dos vendedores, visite a loja ou siga no Instagram.",
};

export default function ContatoPage() {
  return (
    <>
      <div className="wrap pagehead">
        <div className="crumb">Início / Contato</div>
        <h1>Contato</h1>
        <p>Fale com a gente pelo WhatsApp, venha à loja ou siga no Instagram.</p>
      </div>
      <section className="section" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap two">
          <div className="info-card">
            <h3>{loja.nome}</h3>
            <div className="info-row">
              <IconPin />
              <div>{loja.endereco} — {loja.complemento}<br />{loja.cidade} · CEP {loja.cep}</div>
            </div>
            <div className="info-row">
              <IconClock />
              <div>{loja.horario} <span style={{ color: "var(--muted-2)" }}>(a confirmar)</span></div>
            </div>
            <div className="info-row">
              <IconInstagram />
              <div>Instagram: <a style={{ color: "var(--accent-text)" }} href={loja.instagram} target="_blank" rel="noopener">{loja.instagramHandle}</a></div>
            </div>
            <a className="map-link" href={loja.mapsUrl} target="_blank" rel="noopener">
              <IconPin width={16} height={16} /> Ver no mapa / como chegar
            </a>
          </div>

          <div className="info-card">
            <h3>Fale com um vendedor</h3>
            <div className="sellers">
              {sellers.map((s) => (
                <div className="seller" key={s.whatsapp}>
                  <div className="who">
                    <div className="av">{s.nome[0]}</div>
                    <div>
                      <div className="name">{s.nome}</div>
                      <div className="num">{s.telefone}</div>
                    </div>
                  </div>
                  <a
                    className="btn btn-wa btn-sm"
                    target="_blank"
                    rel="noopener"
                    href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent("Olá, vim pelo site da AutoArt e gostaria de mais informações.")}`}
                  >
                    WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
