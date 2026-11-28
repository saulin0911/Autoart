import Link from "next/link";
import type { Vehicle } from "@/lib/types";
import { BodyIcon } from "./icons";
import {
  brl,
  kmFmt,
  bodyIconId,
  bodyLabel,
  statusLabel,
  statusClass,
  capaFoto,
  waInteresse,
} from "@/lib/format";
import { sellers } from "@/lib/sellers";

export default function VehicleCard({ v }: { v: Vehicle }) {
  const sold = v.status === "vendido";
  const foto = capaFoto(v);
  const wa = waInteresse(v, sellers[0].whatsapp);

  return (
    <article className={"card" + (sold ? " sold-card" : "")}>
      <Link href={`/veiculo/${v.id}`} className="photo" aria-label={`${v.marca} ${v.modelo}`}>
        <div className="tags">
          <span className="tag">{bodyLabel(v)}</span>
          <span className={"tag " + statusClass[v.status]}>
            {v.status !== "vendido" ? "● " : ""}
            {statusLabel[v.status]}
          </span>
        </div>
        {foto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="vphoto" src={foto} alt={`${v.marca} ${v.modelo}`} />
        ) : (
          <>
            <BodyIcon id={bodyIconId(v)} className="carimg" />
            <span className="ph-label">Foto do veículo</span>
          </>
        )}
      </Link>
      <div className="card-body">
        <span className="card-brand">{v.marca}</span>
        <h3>{v.modelo}</h3>
        <div className="card-ver">{v.versao}</div>
        <div className="specs">
          {v.ano} · {kmFmt(v.km)} · {v.cambio}
        </div>
        <div className="price">
          {sold ? (
            <>
              <small>Status</small>Vendido
            </>
          ) : (
            <>
              <small>a partir de</small>
              {brl(v.preco)}
            </>
          )}
        </div>
        <div className="card-actions">
          {sold ? (
            <Link className="btn btn-ghost btn-sm" href="/catalogo">
              Ver similares
            </Link>
          ) : (
            <>
              <Link className="btn btn-ghost btn-sm" href={`/veiculo/${v.id}`}>
                Ver detalhes
              </Link>
              <a className="btn btn-wa btn-sm" href={wa} target="_blank" rel="noopener">
                WhatsApp
              </a>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
