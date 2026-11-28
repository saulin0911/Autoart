import type { Seller } from "./types";

// Vendedores da AutoArt Multimarcas (Baependi/MG).
export const sellers: Seller[] = [
  { nome: "Purga", whatsapp: "5535998843108", telefone: "(35) 99884-3108" },
  { nome: "Adelson", whatsapp: "5535998790279", telefone: "(35) 99879-0279" },
  { nome: "Luana", whatsapp: "5535997308806", telefone: "(35) 99730-8806" },
  { nome: "Anderson", whatsapp: "5535991340272", telefone: "(35) 99134-0272" },
];

// Número usado pelos botões gerais (WhatsApp flutuante, formulários).
export const whatsappPrincipal =
  process.env.NEXT_PUBLIC_WHATSAPP_PRINCIPAL || sellers[0].whatsapp;

export const loja = {
  nome: "AutoArt Multimarcas",
  endereco: "Av. Berenice Catão, 425",
  complemento: "próximo ao Portal da Cidade",
  cidade: "Baependi/MG",
  cep: "37443-000",
  instagram: "https://www.instagram.com/auto.artmultimarcas/",
  instagramHandle: "@auto.artmultimarcas",
  horario: "Seg a Sex: 8h30 – 18h · Sáb: 8h30 – 13h",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Avenida+Berenice+Cat%C3%A3o+425+Baependi+MG",
};
