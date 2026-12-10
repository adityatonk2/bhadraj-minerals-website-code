"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, LogOut, Search, X } from "lucide-react";
import { STATUSES, type Enquiry, type EnquiryStatus } from "@/lib/types";
import { MINERAL_OPTIONS } from "@/lib/schema";
import { cn } from "@/lib/cn";

const badge: Record<EnquiryStatus, string> = {
  New: "bg-gold/20 text-gold", Contacted: "bg-sky-400/15 text-sky-200", Quoted: "bg-violet-400/15 text-violet-200",
  Won: "bg-emerald-400/15 text-emerald-200", Lost: "bg-red-400/15 text-red-200",
};
const fmt = (iso: string) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

export function Dashboard() {
  const router = useRouter();
  const [rows, setRows] = useState<Enquiry[] | null>(null);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [mineral, setMineral] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/enquiries", { cache: "no-store" });
    if (res.status === 401) { router.replace("/admin/login"); return; }
    if (!res.ok) { setError("Could not load enquiries."); return; }
    setRows((await res.json()).enquiries);
  }, [router]);
  useEffect(() => { void load(); }, [load]);

  const stats = useMemo(() => {
    const all = rows ?? [];
    const week = Date.now() - 7 * 864e5;
    return [
      ["Total enquiries", all.length], ["New", all.filter((e) => e.status === "New").length],
      ["Last 7 days", all.filter((e) => +new Date(e.createdAt) > week).length], ["Won", all.filter((e) => e.status === "Won").length],
    ] as const;
  }, [rows]);

  const filtered = useMemo(() => (rows ?? []).filter((e) => {
    if (status !== "All" && e.status !== status) return false;
    if (mineral !== "All" && e.mineral !== mineral) return false;
    const hay = `${e.fullName} ${e.company} ${e.email} ${e.phone} ${e.message}`.toLowerCase();
    return hay.includes(q.trim().toLowerCase());
  }), [rows, q, status, mineral]);

  const open = rows?.find((e) => e.id === openId) ?? null;

  async function patch(id: string, body: { status?: EnquiryStatus; note?: string }) {
    const res = await fetch(`/api/admin/enquiries/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) { const { enquiry } = await res.json(); setRows((r) => r!.map((e) => (e.id === id ? enquiry : e))); }
  }
  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); router.replace("/admin/login"); }

  const control = "rounded-xl border border-ivory/15 bg-navy px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none";

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="eyebrow">Bhadraj Minerals</p><h1 className="mt-2 font-serif text-4xl">Enquiries</h1></div>
        <div className="flex gap-3">
          <a href="/api/admin/export" className="btn-ghost !py-2.5 !text-xs"><Download className="h-4 w-4" aria-hidden />Export CSV</a>
          <button onClick={logout} className="btn-ghost !border-ivory/30 !py-2.5 !text-xs !text-ivory"><LogOut className="h-4 w-4" aria-hidden />Sign out</button>
        </div>
      </header>

      <section aria-label="Overview" className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map(([label, n]) => (
          <div key={label} className="rounded-2xl border border-ivory/10 bg-midnight p-5">
            <p className="text-xs text-ivory/60">{label}</p><p className="mt-2 font-serif text-4xl text-gold">{rows ? n : "–"}</p>
          </div>
        ))}
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <label className="relative min-w-[220px] flex-1"><span className="sr-only">Search enquiries</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ivory/50" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, company, email, phone…" className={cn(control, "w-full pl-9")} />
        </label>
        <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} className={control}>
          <option>All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select aria-label="Filter by mineral" value={mineral} onChange={(e) => setMineral(e.target.value)} className={control}>
          <option>All</option>{MINERAL_OPTIONS.map((m) => <option key={m}>{m}</option>)}
        </select>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-ivory/10 bg-midnight">
        {error && <p role="alert" className="p-6 text-red-300">{error}</p>}
        {!error && rows === null && <p className="p-6 text-ivory/60">Loading…</p>}
        {rows && filtered.length === 0 && (
          <p className="p-10 text-center text-ivory/60">{rows.length === 0 ? "No enquiries yet. Submissions from the website will appear here." : "No enquiries match these filters."}</p>
        )}
        {filtered.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-ivory/10 text-xs text-ivory/55"><tr>
                {["Received", "Name", "Company", "Mineral", "Status"].map((h) => <th key={h} scope="col" className="px-5 py-3 font-medium">{h}</th>)}
              </tr></thead>
              <tbody>{filtered.map((e) => (
                <tr key={e.id} className="border-b border-ivory/5 last:border-0 hover:bg-ivory/5">
                  <td className="whitespace-nowrap px-5 py-3 text-ivory/70">{fmt(e.createdAt)}</td>
                  <td className="px-5 py-3"><button onClick={() => setOpenId(e.id)} className="font-medium text-ivory underline-offset-4 hover:text-gold hover:underline">{e.fullName}</button></td>
                  <td className="px-5 py-3 text-ivory/75">{e.company || "—"}</td>
                  <td className="px-5 py-3 text-ivory/75">{e.mineral}</td>
                  <td className="px-5 py-3"><span className={cn("rounded-full px-3 py-1 text-xs font-medium", badge[e.status])}>{e.status}</span></td>
                </tr>))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {open && <Detail key={open.id} e={open} onClose={() => setOpenId(null)} onPatch={patch} />}
    </div>
  );
}

function Detail({ e, onClose, onPatch }: { e: Enquiry; onClose: () => void; onPatch: (id: string, b: { status?: EnquiryStatus; note?: string }) => Promise<void> }) {
  const [note, setNote] = useState("");
  useEffect(() => {
    const esc = (k: KeyboardEvent) => k.key === "Escape" && onClose();
    window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  const row = (k: string, v: string, href?: string) => (
    <div><dt className="text-xs text-ivory/55">{k}</dt><dd className="mt-0.5 break-words text-sm">{href && v ? <a href={href} className="text-gold hover:underline">{v}</a> : v || "—"}</dd></div>
  );
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={onClose}>
      <aside role="dialog" aria-modal="true" aria-label={`Enquiry from ${e.fullName}`} onClick={(ev) => ev.stopPropagation()} className="h-full w-full max-w-lg overflow-y-auto border-l border-gold/20 bg-midnight p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-xs text-ivory/55">Received {fmt(e.createdAt)}</p><h2 className="mt-1 font-serif text-3xl">{e.fullName}</h2></div>
          <button onClick={onClose} aria-label="Close details" className="grid h-10 w-10 place-items-center rounded-full border border-ivory/20"><X className="h-4 w-4" /></button>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-5">
          {row("Company", e.company)}{row("Mineral", e.mineral)}
          {row("Phone", e.phone, `tel:${e.phone.replace(/\s/g, "")}`)}{row("Email", e.email, `mailto:${e.email}`)}
          {row("Quantity", e.quantity)}
        </dl>
        <h3 className="mt-6 text-xs text-ivory/55">Message</h3>
        <p className="mt-1 whitespace-pre-wrap rounded-xl bg-navy p-4 text-sm leading-relaxed">{e.message}</p>

        <label htmlFor="st" className="mt-6 block text-xs text-ivory/55">Status</label>
        <select id="st" value={e.status} onChange={(ev) => onPatch(e.id, { status: ev.target.value as EnquiryStatus })} className="mt-1 w-full rounded-xl border border-ivory/15 bg-navy px-3 py-2.5 text-sm focus:border-gold focus:outline-none">
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>

        <h3 className="mt-6 text-xs text-ivory/55">Internal notes</h3>
        <ul className="mt-2 space-y-2">
          {e.notes.length === 0 && <li className="text-sm text-ivory/50">No notes yet.</li>}
          {e.notes.map((n, i) => <li key={i} className="rounded-xl bg-navy p-3 text-sm"><p className="whitespace-pre-wrap">{n.text}</p><p className="mt-1 text-xs text-ivory/45">{fmt(n.at)}</p></li>)}
        </ul>
        <form onSubmit={async (ev) => { ev.preventDefault(); if (!note.trim()) return; await onPatch(e.id, { note }); setNote(""); }} className="mt-3 flex gap-2">
          <label className="sr-only" htmlFor="note">Add a note</label>
          <input id="note" value={note} onChange={(ev) => setNote(ev.target.value)} placeholder="Add a note" className="min-w-0 flex-1 rounded-xl border border-ivory/15 bg-navy px-3 py-2.5 text-sm focus:border-gold focus:outline-none" />
          <button className="btn-gold !px-5 !py-2.5 !text-xs">Add</button>
        </form>
      </aside>
    </div>
  );
}
