"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabase } from "@/lib/supabase/client";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const sb = createBrowserSupabase();
      const { error } = await sb.auth.signInWithPassword({ email, password: senha });
      if (error) {
        setErr("E-mail ou senha inválidos.");
        setLoading(false);
        return;
      }
      router.push("/admin/veiculos");
      router.refresh();
    } catch {
      setErr("Não foi possível entrar. Tente novamente.");
      setLoading(false);
    }
  }

  return (
    <div className="login-box">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/autoart-logo.png" alt="AutoArt" style={{ height: 40, margin: "0 auto 1.2rem", display: "block" }} />
      <h2 style={{ textAlign: "center", marginBottom: ".3rem" }}>Painel da loja</h2>
      <p style={{ textAlign: "center", color: "var(--muted)", fontSize: ".9rem", marginBottom: "1.3rem" }}>
        Entre para gerenciar o estoque.
      </p>
      {err && <div className="alert">{err}</div>}
      <form onSubmit={submit}>
        <label className="flabel">E-mail</label>
        <input className="fi" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label className="flabel">Senha</label>
        <input className="fi" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        <button className="btn btn-main" style={{ width: "100%", marginTop: ".4rem" }} disabled={loading}>
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
