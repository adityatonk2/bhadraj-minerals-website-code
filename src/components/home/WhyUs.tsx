import Link from "next/link";
import { ArrowRight, Clock, Gem, Leaf, ShieldCheck, Truck, Zap, type LucideIcon } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Wave } from "@/components/ui/Wave";
import { assets } from "@/config/assets";
import { processStages, strengths } from "@/config/site";

const icons: Record<string, LucideIcon> = { gem: Gem, shield: ShieldCheck, truck: Truck, zap: Zap, clock: Clock, leaf: Leaf };

function MountainFallback() {
  return (
    <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <path d="M0 220 L180 140 L330 200 L560 90 L760 190 L980 110 L1200 190 L1440 120 L1440 300 L0 300 Z" fill="#c9bfb3" opacity=".55" />
      <path d="M0 260 L220 190 L420 250 L640 170 L880 250 L1100 190 L1440 250 L1440 300 L0 300 Z" fill="#8f8c8a" opacity=".6" />
    </svg>
  );
}

export function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-ivory pb-64 pt-20 text-midnight lg:pb-80 lg:pt-28">
      <div className="container-x relative z-10">
        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-16">
          <div data-reveal>
            <p className="eyebrow !text-[#9a7040]">Quality &amp; Operations</p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.06] tracking-[-0.01em]">
              Engineered for Purity. Built for Scale.
            </h2>
            <p className="mt-5 max-w-[34ch] text-[0.95rem] leading-[1.65] text-midnight/75">
              From mineral vein selection to controlled micronizing and batch assay, every consignment meets industrial specification and reaches customers across India and in 10+ countries.
            </p>
            <Link href="/enquiry" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-midnight transition hover:text-[#9a7040]">
              Request Quality Specs <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:gap-x-10 lg:gap-y-10">
            {strengths.map((s, i) => {
              const Icon = icons[s.icon];
              return (
                <li key={s.title} data-reveal className="border-t border-midnight/15 pt-5">
                  <div className="flex items-center justify-between text-[#9a7040]">
                    <span className="font-sans text-[0.68rem] font-medium tracking-[0.22em]">0{i + 1}</span>
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  </div>
                  <h3 className="mt-3.5 font-serif text-[1.22rem] font-medium leading-[1.15] text-midnight">{s.title}</h3>
                  <p className="mt-2 text-[0.8rem] leading-[1.55] text-midnight/65">{s.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mine-to-Market 4-Stage Pipeline */}
        <div data-reveal className="mt-16 border-t border-midnight/12 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="eyebrow !text-[#9a7040]">Mine to Market</p>
            <p className="text-[0.78rem] font-medium text-midnight/60">Controlled mineral processing at every stage</p>
          </div>
          <ol className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processStages.map((stage) => (
              <li key={stage.step} className="rounded-lg border border-midnight/10 bg-[#FAF6F0]/80 p-5">
                <span className="font-sans text-[0.68rem] font-semibold tracking-[0.22em] text-[#9a7040]">STAGE {stage.step}</span>
                <h3 className="mt-2 font-serif text-[1.25rem] font-medium text-midnight">{stage.title}</h3>
                <p className="mt-1.5 text-[0.82rem] leading-[1.55] text-midnight/70">{stage.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 overflow-hidden lg:h-80" aria-hidden>
        <div data-parallax="0.06" className="absolute inset-x-0 -bottom-8 -top-8">
          <ImageSlot src={assets.whyUsBackdrop} alt="" className="h-full w-full">
            <MountainFallback />
          </ImageSlot>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ivory from-15% via-ivory/65 via-45% to-transparent" />
      </div>
      <Wave fill="#091824" className="z-10" />
    </section>
  );
}
