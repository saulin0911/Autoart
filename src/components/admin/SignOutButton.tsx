"use client";
import { useRouter } from "next/navigation";
import { createBrowserSupabase } from "@/lib/supabase/client";

export default function SignOutButton() {
  const router = useRouter();
  async function out() {
    try {
      const sb = createBrowserSupabase();
      await sb.auth.signOut();
    } catch {}
    router.push("/admin");
    router.refresh();
  }
  return (
    <button className="btn btn-ghost btn-sm" onClick={out}>
      Sair
    </button>
  );
}
