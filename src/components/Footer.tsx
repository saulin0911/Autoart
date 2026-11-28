import Link from "next/link";
import { loja } from "@/lib/sellers";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/autoart-logo.png" alt="AutoArt Multimarcas" />
          <p>Compra, venda, troca e financiamento de carros e motos em {loja.cidade}.</p>
        </div>
        <div className="foot-links">
          <div className="foot-col">
            <h4>Navegar</h4>
            <Link href="/">Início</Link>
            <Link href="/catalogo">Catálogo</Link>
            <Link href="/financiamento">Financiamento</Link>
            <Link href="/compra-e-troca">Compra &amp; Troca</Link>
            <Link href="/contato">Contato</Link>
          </div>
          <div className="foot-col">
            <h4>Contato</h4>
            <a href={loja.instagram} target="_blank" rel="noopener">{loja.instagramHandle}</a>
            <a href={loja.mapsUrl} target="_blank" rel="noopener">{loja.endereco}</a>
            <span style={{ color: "#6c766f", fontSize: ".88rem" }}>{loja.cidade}</span>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="copy">© {new Date().getFullYear()} AutoArt Multimarcas · Baependi/MG</div>
      </div>
    </footer>
  );
}
