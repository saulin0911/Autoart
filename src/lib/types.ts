export type Tipo = "carro" | "moto";
export type Body = "hatch" | "sedan" | "suv" | "pickup" | "moto";
export type Status = "disponivel" | "reservado" | "vendido";

export interface Foto {
  url: string;
  ordem?: number;
  capa?: boolean;
}

export interface Vehicle {
  id: string;
  tipo: Tipo;
  marca: string;
  modelo: string;
  versao: string;
  ano: number;
  km: number;
  cambio: string; // "Manual" | "Automático"
  combustivel: string; // "Flex" | "Gasolina" | "Diesel" | "Elétrico"
  cor: string;
  preco: number;
  body: Body;
  status: Status;
  destaque: boolean;
  descricao?: string;
  fotos: Foto[];
}

export interface Seller {
  nome: string;
  whatsapp: string; // só dígitos, formato internacional
  telefone: string; // formatado para exibição
}
