"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Wave } from "@/components/ui/Wave";
import { assets } from "@/config/assets";
import { industries, industryDetails } from "@/config/site";

const fallbackTone: Record<string, string> = {
  Construction: "from-[#1d3142] to-[#3c342b]",
  "Paints & Coatings": "from-[#1a2b3c] to-[#4a3225]",
  Plastics: "from-[#1a2631] to-[#3d4854]",
  Ceramics: "from-[#3d3731] to-[#6a6056]",
  Paper: "from-[#4a453f] to-[#7c756d]",
  Rubber: "from-[#121a22] to-[#2b3640]",
  Glass: "from-[#162736] via-[#21384a] to-[#0e1a24]",
};

export function Industries() {
  const [selected, setSelected] = useState<string>(industries[0]);
  const active = industryDetails[selected];

  return (
    <section id="industries" className="relative overflow-hidden bg-midnight pb-36 pt-32 sm:pt-40 lg:pb-44 lg:pt-44">
      <Wave fill="#F2E9E0" flip />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[minmax(0,340px)_1fr]">
        <div data-reveal>
          <p className="eyebrow">Industries We Serve</p>
          <h2 className="mt-5 font-serif text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.06] tracking-[-0.01em]">
            Powering Industries Across The Globe
          </h2>
          <p className="mt-4 max-w-[32ch] text-[0.92rem] leading-[1.65] text-ivory/75">
            Select a sector to inspect recommended Bhadraj mineral grades and formulation benefits.
          </p>

          <div className="mt-6 rounded-xl border border-gold/25 bg-navy/60 p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold">{selected}</span>
              <span className="font-sans text-[0.7rem] text-ivory/55">{active.minerals.length} Core Grades</span>
            </div>
            <p className="mt-2.5 text-[0.84rem] leading-[1.6] text-ivory/85">{active.role}</p>
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {active.minerals.map((m) => (
                <span key={m} className="rounded border border-ivory/15 bg-midnight/60 px-2.5 py-1 text-[0.7rem] text-ivory/85">
                  {m}
                </span>
              ))}
            </div>
          </div>

          <Link href={`/enquiry?mineral=${encodeURIComponent(active.primaryMineral)}`} className="btn-ghost mt-7">
            Enquire for {selected} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="-mx-5 snap-x snap-mandatory overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0" tabIndex={0} aria-label="Industries gallery">
          <ul className="flex min-w-max gap-0 pr-5 lg:min-w-0 lg:pr-0">
            {industries.map((name, i) => {
              const tall = i % 2 === 0;
              const isActive = selected === name;
              return (
                <li key={name} data-reveal className="group relative -ml-5 w-[150px] shrink-0 snap-start first:ml-0 sm:w-[172px] lg:w-auto lg:min-w-0 lg:flex-1">
                  <button
                    type="button"
                    onClick={() => setSelected(name)}
                    aria-pressed={isActive}
                    className="block w-full text-left focus-visible:outline-none"
                  >
                    <div className={`relative w-full overflow-hidden [clip-path:polygon(18%_0,100%_0,82%_100%,0_100%)] ${tall ? "aspect-[3/5]" : "mt-6 aspect-[3/4.4]"}`}>
                      <ImageSlot src={assets.industries[name]} alt={`${name} industry`} zoom className="h-full w-full">
                        <div className={`absolute inset-0 bg-gradient-to-br ${fallbackTone[name] ?? "from-[#162736] to-[#0e1a24]"}`} />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(213,166,108,0.18),transparent_60%)]" />
                      </ImageSlot>
                      <div
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                          isActive
                            ? "bg-gradient-to-t from-gold/25 via-transparent to-transparent opacity-100"
                            : "bg-gradient-to-t from-midnight/65 via-midnight/15 to-midnight/20 opacity-90 group-hover:opacity-65"
                        }`}
                        aria-hidden
                      />
                    </div>
                    <p
                      className={`mt-4 w-[82%] text-center font-sans text-[0.72rem] tracking-[0.04em] transition-colors ${
                        isActive ? "font-semibold text-gold" : "text-ivory/80 group-hover:text-gold"
                      }`}
                    >
                      {name}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <Wave fill="#F2E9E0" />
    </section>
  );
}
