import Link from "next/link";
import SignOutButton from "./SignOutButton";

export default function AdminTop({ title }: { title: string }) {
  return (
    <div className="admin-top">
      <div style={{ display: "flex", alignItems: "center", gap: ".7rem" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="logo" src="/autoart-logo.png" alt="AutoArt" />
        <strong style={{ fontFamily: "var(--display),sans-serif" }}>{title}</strong>
      </div>
      <div style={{ display: "flex", gap: ".6rem", alignItems: "center" }}>
        <Link href="/admin/veiculos" className="btn btn-ghost btn-sm">Estoque</Link>
        <SignOutButton />
      </div>
    </div>
  );
}
