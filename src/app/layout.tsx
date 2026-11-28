import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { SvgDefs } from "@/components/icons";

export const metadata: Metadata = {
  title: "AutoArt Multimarcas | Carros e motos em Baependi/MG",
  description:
    "Compra, venda, troca e financiamento de carros nacionais e motos populares, seminovos e selecionados, em Baependi/MG. Até 21x no cartão e financiamento em até 60x.",
  openGraph: {
    title: "AutoArt Multimarcas",
    description: "Carros e motos seminovos em Baependi/MG. Compra, venda, troca e financiamento.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A0B0A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <SvgDefs />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
