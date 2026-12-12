"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Mail, MessageCircle, Phone, TriangleAlert } from "lucide-react";
import { MINERAL_OPTIONS, enquirySchema, type EnquiryInput } from "@/lib/schema";
import { site } from "@/config/site";

type Status = "idle" | "loading" | "success" | "error";

function Field({ label, error, children, id, optional }: { label: string; error?: string; children: React.ReactNode; id: string; optional?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex justify-between text-xs font-semibold text-midnight/80">
        {label}{optional && <span className="font-normal text-midnight/45">Optional</span>}
      </label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs text-red-800">{error}</p>}
    </div>
  );
}

export function EnquiryForm({ defaultMineral }: { defaultMineral?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const initial = (MINERAL_OPTIONS as readonly string[]).includes(defaultMineral ?? "") ? defaultMineral! : "";

  const { register, handleSubmit, reset, setError, formState: { errors } } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { fullName: "", company: "", phone: "", email: "", mineral: initial, quantity: "", message: "", website: "" },
  });

  const aria = (k: keyof EnquiryInput) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-err` : undefined } as const);

  async function onSubmit(values: EnquiryInput) {
    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setStatus("success"); reset(); return; }
      if (res.status === 422 && data.fields) {
        for (const [k, v] of Object.entries<string[]>(data.fields)) setError(k as keyof EnquiryInput, { message: v[0] });
      }
      setServerError(data.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError("Network problem. Check your connection and try again, or call us directly.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-10 text-center text-midnight">
        <CheckCircle2 className="h-12 w-12 text-[#9a7040]" strokeWidth={1.3} aria-hidden />
        <h2 className="font-serif text-3xl font-medium">Enquiry received</h2>
        <p className="max-w-sm text-sm text-midnight/75">Thank you. Our team will contact you on the phone or email you provided.</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <a href={site.whatsappHref} className="btn-gold"><MessageCircle className="h-4 w-4" aria-hidden />WhatsApp us</a>
          <button type="button" onClick={() => setStatus("idle")} className="rounded-full border border-midnight/25 px-6 py-3 text-sm font-medium text-midnight">Send another enquiry</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 text-midnight sm:grid-cols-2" aria-busy={status === "loading"}>
      <Field id="fullName" label="Full Name" error={errors.fullName?.message}><input id="fullName" autoComplete="name" className="field" {...aria("fullName")} {...register("fullName")} /></Field>
      <Field id="company" label="Company Name" optional error={errors.company?.message}><input id="company" autoComplete="organization" className="field" {...register("company")} /></Field>
      <Field id="phone" label="Phone Number" error={errors.phone?.message}><input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" className="field" {...aria("phone")} {...register("phone")} /></Field>
      <Field id="email" label="Email" error={errors.email?.message}><input id="email" type="email" autoComplete="email" className="field" {...aria("email")} {...register("email")} /></Field>
      <Field id="mineral" label="Mineral Required" error={errors.mineral?.message}>
        <select id="mineral" className="field" {...aria("mineral")} {...register("mineral")}>
          <option value="">Select a mineral</option>
          {MINERAL_OPTIONS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </Field>
      <Field id="quantity" label="Estimated Quantity" optional error={errors.quantity?.message}><input id="quantity" placeholder="e.g. 20 tonnes per month" className="field" {...register("quantity")} /></Field>
      <div className="sm:col-span-2">
        <Field id="message" label="Message" error={errors.message?.message}><textarea id="message" rows={5} className="field resize-y" {...aria("message")} {...register("message")} /></Field>
      </div>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>Website<input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>

      <div className="sm:col-span-2">
        {status === "error" && (
          <div role="alert" className="mb-4 flex items-start gap-3 rounded-xl border border-red-800/30 bg-red-50 p-4 text-sm text-red-900">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>{serverError} <a href={site.phoneHref} className="font-semibold underline">Call {site.phone}</a></p>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={status === "loading"} className="btn-gold min-w-44 disabled:opacity-70">
            {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Sending…</> : "Send Enquiry"}
          </button>
          <a href={site.phoneHref} className="inline-flex items-center gap-2 text-sm font-medium"><Phone className="h-4 w-4" aria-hidden />{site.phone}</a>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-sm font-medium"><Mail className="h-4 w-4" aria-hidden />{site.email}</a>
          <a href={`mailto:${site.emailSecondary}`} className="inline-flex items-center gap-2 text-sm font-medium"><Mail className="h-4 w-4" aria-hidden />{site.emailSecondary}</a>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium"><MessageCircle className="h-4 w-4" aria-hidden />WhatsApp</a>
        </div>
      </div>
    </form>
  );
}
