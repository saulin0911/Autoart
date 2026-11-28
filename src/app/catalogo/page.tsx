import CatalogClient, { InitialFilters } from "@/components/CatalogClient";
import { getVehicles } from "@/lib/vehicles";

export const metadata = {
  title: "Catálogo de veículos | AutoArt Multimarcas",
  description: "Carros nacionais e motos populares, seminovos e selecionados em Baependi/MG.",
};

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: { [k: string]: string | undefined };
}) {
  const vehicles = await getVehicles();
  const initial: InitialFilters = {
    tipo: searchParams.tipo === "carro" || searchParams.tipo === "moto" ? searchParams.tipo : "all",
    suv: searchParams.cat === "suv",
    cambio: searchParams.cambio || "",
    maxPrice: searchParams.max ? Number(searchParams.max) : 0,
    q: searchParams.q || "",
  };

  return (
    <>
      <div className="wrap pagehead">
        <div className="crumb">Início / Catálogo</div>
        <h1>Catálogo de veículos</h1>
        <p>Carros nacionais e motos populares, seminovos e selecionados. Use os filtros para achar o ideal.</p>
      </div>
      <section className="section" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap">
          <CatalogClient vehicles={vehicles} initial={initial} />
        </div>
      </section>
    </>
  );
}
