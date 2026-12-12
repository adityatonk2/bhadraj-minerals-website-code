import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { assets } from "@/config/assets";
import { site } from "@/config/site";

function QuarryFallback() {
  return (
    <svg viewBox="0 0 1440 420" preserveAspectRatio="xMaxYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs><linearGradient id="ctasky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1b29" /><stop offset=".7" stopColor="#2a3544" /><stop offset="1" stopColor="#8a6a4c" /></linearGradient></defs>
      <rect width="1440" height="420" fill="url(#ctasky)" />
      <path d="M0 300 L260 190 L520 280 L800 170 L1100 270 L1440 190 L1440 420 L0 420 Z" fill="#1b2835" />
    </svg>
  );
}

export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-midnight pb-24 pt-20 sm:pt-28 lg:pb-28 lg:pt-32">
      <div className="absolute inset-0" aria-hidden>
        <ImageSlot src={assets.ctaBackdrop} alt="" className="h-full w-full"><QuarryFallback /></ImageSlot>
        <div className="absolute inset-0 bg-gradient-to-b from-midnight via-midnight/45 to-midnight/85" />
      </div>
      <div className="container-x relative">
        <div data-reveal className="flex flex-col gap-7 rounded-2xl border border-gold/25 bg-midnight/88 p-8 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.85)] backdrop-blur-md sm:p-10 lg:max-w-[820px] lg:flex-row lg:items-center lg:gap-10">
          <h2 className="shrink-0 font-serif text-[clamp(2rem,3.4vw,2.6rem)] font-medium leading-[1.05]">
            Let&apos;s Build <span className="italic text-gold">Together</span>
          </h2>
          <span className="hidden h-11 w-px shrink-0 bg-ivory/20 lg:block" aria-hidden />
          <p className="max-w-[26ch] text-sm leading-relaxed text-ivory/80">
            Have a query or project in mind? Our team is here to help.
            <a href={`mailto:${site.email}`} className="mt-2.5 flex items-center gap-2 break-all text-gold transition hover:text-ivory"><Mail className="h-4 w-4 shrink-0" aria-hidden />{site.email}</a>
            <a href={`mailto:${site.emailSecondary}`} className="mt-1.5 flex items-center gap-2 break-all text-gold transition hover:text-ivory"><Mail className="h-4 w-4 shrink-0" aria-hidden />{site.emailSecondary}</a>
          </p>
          <Link href="/enquiry" className="btn-gold shrink-0 whitespace-nowrap lg:ml-auto">
            Request Enquiry <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
