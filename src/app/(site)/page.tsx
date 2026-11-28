import Link from "next/link";
import HeroSearch from "@/components/HeroSearch";
import {
  IconCar, IconMoto, IconSuv, IconGear, IconManual, IconTag,
  IconCheck, IconArrow, IconPin,
} from "@/components/icons";
import { getVehicles } from "@/lib/vehicles";
import { loja } from "@/lib/sellers";

export default async function Home() {
  const vehicles = await getVehicles();
  const live = vehicles.filter((v) => v.status !== "vendido");
  const count = (f: (v: (typeof vehicles)[number]) => boolean) => live.filter(f).length;

  const cats = [
    { k: "carro", t: "Carros", icon: <IconCar />, n: count((v) => v.tipo === "carro"), href: "/catalogo?tipo=carro" },
    { k: "moto", t: "Motos", icon: <IconMoto />, n: count((v) => v.tipo === "moto"), href: "/catalogo?tipo=moto" },
    { k: "suv", t: "SUVs", icon: <IconSuv />, n: count((v) => v.body === "suv"), href: "/catalogo?cat=suv" },
    { k: "auto", t: "Automáticos", icon: <IconGear />, n: count((v) => v.cambio === "Automático"), href: "/catalogo?cambio=Autom%C3%A1tico" },
    { k: "manual", t: "Manual", icon: <IconManual />, n: count((v) => v.cambio === "Manual"), href: "/catalogo?cambio=Manual" },
    { k: "ate20", t: "Até R$ 20 mil", icon: <IconTag />, n: count((v) => v.preco > 0 && v.preco <= 20000), href: "/catalogo?max=20000" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-center wrap">
          <h1 style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
            AutoArt Multimarcas — carros e motos em Baependi/MG
          </h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-logo" src="/autoart-logo.png" alt="AutoArt Multimarcas" />
          <HeroSearch />
          <div className="hero-badges">
            <span className="badge">💳 Até 21x no cartão</span>
            <span className="badge">📑 Financiamento até 60x</span>
            <span className="badge">🔁 Aceitamos seu usado</span>
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Navegue por categoria</span>
              <h2>Encontre o veículo certo</h2>
            </div>
            <Link className="btn btn-ghost btn-sm" href="/catalogo">Ver tudo</Link>
          </div>
          <div className="catcards">
            {cats.map((c) => (
              <Link key={c.k} className="catcard" href={c.href}>
                <div className="cc-ic">{c.icon}</div>
                <div className="cc-main">
                  <h3>{c.t}</h3>
                  <div className="cc-count">{c.n} veículos</div>
                </div>
                <span className="cc-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Simples assim</span>
              <h2>Como funciona</h2>
              <p>Do interesse à chave na mão, sem complicação.</p>
            </div>
          </div>
          <div className="steps">
            <div className="step"><div className="n">01</div><h3>Escolha o veículo</h3><p>Navegue pelo catálogo, filtre por tipo, marca e preço e veja a ficha completa de cada veículo.</p></div>
            <div className="step"><div className="n">02</div><h3>Fale no WhatsApp</h3><p>Tire dúvidas direto com o vendedor, combine uma visita ou peça mais fotos e vídeos.</p></div>
            <div className="step"><div className="n">03</div><h3>Negocie e retire</h3><p>Avaliamos seu usado na troca, cuidamos do financiamento e da documentação. É só retirar.</p></div>
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><div><span className="eyebrow">Por que a AutoArt</span><h2>Sem complicação, do começo ao fim</h2></div></div>
          <div className="features">
            <div className="feature"><IconCheck className="ico" /><h3>Procedência</h3><p>Veículos revisados e selecionados, com transparência na negociação.</p></div>
            <div className="feature"><IconCheck className="ico" /><h3>Documentação em dia</h3><p>Processo organizado e sem pegadinha, do contrato à transferência.</p></div>
            <div className="feature"><IconCheck className="ico" /><h3>Atendimento direto</h3><p>Você fala com o vendedor pelo WhatsApp, sem robô e sem espera.</p></div>
            <div className="feature"><IconCheck className="ico" /><h3>Troca e financiamento</h3><p>Seu usado na entrada e parcelas que cabem no bolso.</p></div>
          </div>
        </div>
      </section>

      {/* NOSSA LOJA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two" style={{ alignItems: "center" }}>
          <div>
            <span className="eyebrow">Nossa loja</span>
            <h2 style={{ marginTop: ".3rem", fontSize: "clamp(1.5rem,3.2vw,2.2rem)" }}>Uma multimarcas feita para você confiar</h2>
            <p style={{ color: "var(--muted)", marginTop: ".9rem" }}>
              A AutoArt Multimarcas trabalha com carros nacionais e motos das marcas mais procuradas, em {loja.cidade}. Foco em atendimento próximo e veículos em que você pode confiar.
            </p>
            <ul className="feature-list" style={{ marginTop: "1.1rem" }}>
              <li><IconCheck className="chk" />Veículos revisados e selecionados</li>
              <li><IconCheck className="chk" />Documentação em dia e processo transparente</li>
              <li><IconCheck className="chk" />Carros e motos para todos os perfis</li>
              <li><IconCheck className="chk" />Atendimento direto com o vendedor pelo WhatsApp</li>
            </ul>
            <Link className="btn btn-main" style={{ marginTop: "1.3rem" }} href="/catalogo">Ver nosso estoque</Link>
          </div>
          <div>
            <div className="store-visual">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/autoart-logo.png" alt="AutoArt Multimarcas" />
              <span>Foto da loja / equipe</span>
            </div>
            <div className="addr-card">
              <div className="ac-left">
                <IconPin />
                <div>
                  <div className="ac-t">{loja.endereco}</div>
                  <div className="ac-s">{loja.cidade} · {loja.complemento}</div>
                </div>
              </div>
              <a className="btn btn-ghost btn-sm" target="_blank" rel="noopener" href={loja.mapsUrl}>Como chegar</a>
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><div><span className="eyebrow">Quem comprou, recomenda</span><h2>O que dizem nossos clientes</h2><p>Exemplos — serão substituídos pelas avaliações reais da loja.</p></div></div>
          <div className="tcards">
            <div className="tcard"><div className="tstars">★★★★★</div><p>&quot;Atendimento excelente, me ajudaram em tudo e saí com a moto no mesmo dia. Recomendo!&quot;</p><div className="twho"><div className="tav">J</div><div><div className="tname">João P.</div><div className="tmeta">Honda CG Titan · exemplo</div></div></div></div>
            <div className="tcard"><div className="tstars">★★★★★</div><p>&quot;Negociação transparente e pegaram meu usado na troca por um preço justo. Muito bom.&quot;</p><div className="twho"><div className="tav">M</div><div><div className="tname">Maria S.</div><div className="tmeta">Fiat Strada · exemplo</div></div></div></div>
            <div className="tcard"><div className="tstars">★★★★★</div><p>&quot;Financiamento aprovado rapidinho e equipe super atenciosa do começo ao fim.&quot;</p><div className="twho"><div className="tav">R</div><div><div className="tname">Rafael A.</div><div className="tmeta">Chevrolet Onix · exemplo</div></div></div></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-band">
            <div className="cta-in">
              <div>
                <span className="eyebrow" style={{ color: "#38E39A" }}>Fale com a gente</span>
                <h2 style={{ marginTop: ".3rem" }}>Pronto para encontrar seu veículo?</h2>
                <p>Atendimento direto com o vendedor, sem espera.</p>
              </div>
              <Link className="btn btn-main" href="/contato">Falar com um vendedor <IconArrow width={18} height={18} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
