"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconMenu } from "./icons";

const links: [string, string][] = [
  ["/", "Início"],
  ["/catalogo", "Catálogo"],
  ["/financiamento", "Financiamento"],
  ["/compra-e-troca", "Compra & Troca"],
  ["/contato", "Contato"],
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(isHome);

  useEffect(() => {
    function onScroll() {
      setAtTop(isHome && window.scrollY < 320);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={"header" + (atTop ? " at-top" : "")}>
      <nav className="nav">
        <Link href="/" className="brand" aria-label="AutoArt Multimarcas — início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo" src="/autoart-logo.png" alt="AutoArt Multimarcas" />
        </Link>
        <button className="burger" aria-label="Abrir menu" onClick={() => setOpen((o) => !o)}>
          <IconMenu width={22} height={22} />
        </button>
        <div className={"nav-menu" + (open ? " open" : "")}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={"link" + (pathname === href ? " active" : "")}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
