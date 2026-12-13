"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import { MINERAL_OPTIONS, enquirySchema, type EnquiryInput } from "@/lib/schema";
import { site } from "@/config/site";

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

function buildMessage(v: EnquiryInput) {
  const lines: (string | null)[] = [
    "New Enquiry — Bhadraj Minerals Website",
    "",
    `Name: ${v.fullName}`,
    v.company ? `Company: ${v.company}` : null,
    `Email: ${v.email}`,
    `Phone: ${v.phone}`,
    `Mineral Required: ${v.mineral}`,
    v.quantity ? `Estimated Quantity: ${v.quantity}` : null,
    "",
    "Message:",
    v.message,
  ];
  return lines.filter((l): l is string => l !== null).join("\n");
}

function whatsappUrlFor(v: EnquiryInput) {
  const base = site.whatsappHref.split("?")[0];
  return `${base}?text=${encodeURIComponent(buildMessage(v))}`;
}

function emailUrlFor(v: EnquiryInput) {
  const subject = encodeURIComponent(`Enquiry: ${v.mineral} — ${v.fullName}`);
  return `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(buildMessage(v))}`;
}

export function EnquiryForm({ defaultMineral }: { defaultMineral?: string }) {
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);
  const initial = (MINERAL_OPTIONS as readonly string[]).includes(defaultMineral ?? "") ? defaultMineral! : "";

  const { register, handleSubmit, reset, trigger, getValues, formState: { errors } } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { fullName: "", company: "", phone: "", email: "", mineral: initial, quantity: "", message: "" },
  });

  const aria = (k: keyof EnquiryInput) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-err` : undefined } as const);

  function onSubmit(values: EnquiryInput) {
    const links = { wa: whatsappUrlFor(values), mail: emailUrlFor(values) };
    setSent(links);
    reset();
    window.open(links.wa, "_blank", "noopener,noreferrer");
  }

  async function onEmailSubmit() {
    const valid = await trigger();
    if (!valid) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    const links = { wa: whatsappUrlFor(getValues()), mail: emailUrlFor(getValues()) };
    setSent(links);
    reset();
    window.location.href = links.mail;
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-10 text-center text-midnight">
        <CheckCircle2 className="h-12 w-12 text-[#9a7040]" strokeWidth={1.3} aria-hidden />
        <h2 className="font-serif text-3xl font-medium">Your enquiry is ready</h2>
        <p className="max-w-sm text-sm text-midnight/75">We&apos;ve prepared your details — send them via WhatsApp or email to complete your enquiry, and our team will respond shortly.</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <a href={sent.wa} target="_blank" rel="noopener noreferrer" className="btn-gold"><MessageCircle className="h-4 w-4" aria-hidden />Send via WhatsApp</a>
          <a href={sent.mail} className="inline-flex items-center gap-2 rounded-full border border-midnight/25 px-6 py-3 text-sm font-medium text-midnight"><Mail className="h-4 w-4" aria-hidden />Send via Email</a>
          <button type="button" onClick={() => setSent(null)} className="rounded-full border border-midnight/25 px-6 py-3 text-sm font-medium text-midnight">Send another enquiry</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 text-midnight sm:grid-cols-2">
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

      <div className="sm:col-span-2">
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="btn-gold min-w-44"><MessageCircle className="h-4 w-4" aria-hidden />Send via WhatsApp</button>
          <button type="button" onClick={onEmailSubmit} className="inline-flex items-center gap-2 rounded-full border border-midnight/25 px-6 py-3 text-sm font-medium text-midnight"><Mail className="h-4 w-4" aria-hidden />Send via Email</button>
          <a href={site.phoneHref} className="inline-flex items-center gap-2 text-sm font-medium"><Phone className="h-4 w-4" aria-hidden />{site.phone}</a>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-sm font-medium"><Mail className="h-4 w-4" aria-hidden />{site.email}</a>
          <a href={`mailto:${site.emailSecondary}`} className="inline-flex items-center gap-2 text-sm font-medium"><Mail className="h-4 w-4" aria-hidden />{site.emailSecondary}</a>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium"><MessageCircle className="h-4 w-4" aria-hidden />WhatsApp</a>
        </div>
      </div>
    </form>
  );
}
