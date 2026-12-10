"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    if (res.ok) { router.replace("/admin"); router.refresh(); return; }
    const data = await res.json().catch(() => ({}));
    setError(data.error ?? "Could not sign in."); setBusy(false);
  }

  return (
    <main className="grid min-h-screen place-items-center px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl border border-gold/25 bg-midnight p-8">
        <LogoMark className="mb-6 h-10 w-auto" />
        <h1 className="font-serif text-3xl">Admin sign in</h1>
        <label htmlFor="pw" className="mt-6 block text-xs font-semibold text-ivory/80">Password</label>
        <input id="pw" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-ivory/20 bg-navy px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none" />
        {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}
        <button disabled={busy} className="btn-gold mt-6 w-full disabled:opacity-70">{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : "Sign in"}</button>
      </form>
    </main>
  );
}
