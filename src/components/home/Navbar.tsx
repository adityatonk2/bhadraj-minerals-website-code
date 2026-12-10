"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { nav } from "@/config/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open ? "bg-midnight/95 py-2 shadow-[0_1px_0_rgba(213,166,108,0.18)] backdrop-blur-md" : "bg-transparent py-3.5 lg:py-4",
      )}
    >
      <div className="container-x grid grid-cols-[auto_1fr_auto] items-center gap-6">
        <Logo />
        <nav aria-label="Primary" className="hidden justify-center lg:flex">
          <ul className="flex items-center gap-10">
            {nav.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="group relative py-2 text-[0.8125rem] font-medium tracking-[0.04em] text-ivory/85 transition hover:text-gold">
                  {n.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-end gap-3">
          <Link href="/enquiry" className="btn-gold hidden !px-5 !py-2.5 !text-xs sm:inline-flex">
            Request Enquiry <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          <button
            type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-gold lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="container-x lg:hidden">
        <ul className="mt-4 flex flex-col border-t border-gold/20 pb-6">
          {nav.map((n) => (
            <li key={n.label} className="border-b border-ivory/10">
              <Link href={n.href} onClick={() => setOpen(false)} className="block py-4 font-serif text-2xl text-ivory">{n.label}</Link>
            </li>
          ))}
          <li className="pt-6">
            <Link href="/enquiry" onClick={() => setOpen(false)} className="btn-gold w-full">Request Enquiry</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
