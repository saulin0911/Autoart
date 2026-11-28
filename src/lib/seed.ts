import type { Vehicle } from "./types";

/** Veículos de exemplo — usados quando o Supabase ainda não está configurado,
 *  para o site funcionar em demonstração. Substituídos pelo estoque real do banco. */
export const seedVehicles: Vehicle[] = [
  { id: "1", tipo: "carro", marca: "Fiat", modelo: "Strada Endurance CS", versao: "1.4 Flex", ano: 2021, km: 42000, cambio: "Manual", combustivel: "Flex", cor: "Branco", preco: 89900, body: "pickup", status: "disponivel", destaque: true, fotos: [] },
  { id: "2", tipo: "carro", marca: "Chevrolet", modelo: "Onix LT", versao: "1.0 Flex", ano: 2020, km: 47300, cambio: "Manual", combustivel: "Flex", cor: "Prata", preco: 64900, body: "hatch", status: "disponivel", destaque: false, fotos: [] },
  { id: "3", tipo: "carro", marca: "Hyundai", modelo: "HB20 Vision", versao: "1.0 Flex", ano: 2022, km: 35000, cambio: "Automático", combustivel: "Flex", cor: "Cinza", preco: 74900, body: "hatch", status: "disponivel", destaque: true, fotos: [] },
  { id: "4", tipo: "carro", marca: "Volkswagen", modelo: "Gol", versao: "1.0 Flex", ano: 2019, km: 58000, cambio: "Manual", combustivel: "Flex", cor: "Preto", preco: 52900, body: "hatch", status: "disponivel", destaque: false, fotos: [] },
  { id: "5", tipo: "carro", marca: "Jeep", modelo: "Renegade Sport", versao: "1.8 Flex", ano: 2020, km: 61000, cambio: "Automático", combustivel: "Flex", cor: "Branco", preco: 0, body: "suv", status: "vendido", destaque: false, fotos: [] },
  { id: "6", tipo: "moto", marca: "Honda", modelo: "CG Titan 160", versao: "160cc", ano: 2023, km: 12800, cambio: "Manual", combustivel: "Gasolina", cor: "Vermelha", preco: 15900, body: "moto", status: "disponivel", destaque: true, fotos: [] },
  { id: "7", tipo: "moto", marca: "Yamaha", modelo: "MT-09 Tracer", versao: "850cc", ano: 2017, km: 31500, cambio: "Manual", combustivel: "Gasolina", cor: "Azul", preco: 46900, body: "moto", status: "disponivel", destaque: false, fotos: [] },
  { id: "8", tipo: "moto", marca: "Honda", modelo: "Sahara 300 Rally", versao: "300cc", ano: 2025, km: 4200, cambio: "Manual", combustivel: "Gasolina", cor: "Vermelha", preco: 28500, body: "moto", status: "reservado", destaque: true, fotos: [] },
  { id: "9", tipo: "moto", marca: "Honda", modelo: "Biz 125", versao: "125cc", ano: 2014, km: 38000, cambio: "Automático", combustivel: "Gasolina", cor: "Preta", preco: 9900, body: "moto", status: "disponivel", destaque: false, fotos: [] },
  { id: "10", tipo: "moto", marca: "Honda", modelo: "PCX 160", versao: "160cc", ano: 2024, km: 6500, cambio: "Automático", combustivel: "Gasolina", cor: "Cinza", preco: 18900, body: "moto", status: "disponivel", destaque: true, fotos: [] },
  { id: "11", tipo: "carro", marca: "Hyundai", modelo: "Creta Comfort", versao: "1.6 Flex", ano: 2021, km: 55000, cambio: "Automático", combustivel: "Flex", cor: "Prata", preco: 98900, body: "suv", status: "disponivel", destaque: false, fotos: [] },
];
