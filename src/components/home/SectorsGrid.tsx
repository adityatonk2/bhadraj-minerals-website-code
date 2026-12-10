"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BatteryCharging,
  Beaker,
  Building2,
  ChevronDown,
  CircleDot,
  Disc,
  Droplets,
  FileText,
  Filter,
  Flame,
  FlaskConical,
  Fuel,
  Landmark,
  Layers,
  Paintbrush,
  Palette,
  PenTool,
  Scissors,
  ShieldCheck,
  Sparkles,
  Sprout,
  Wheat,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { assets } from "@/config/assets";
import { sectorCatalog, sectorCategories } from "@/config/site";

const sectorIcons: Record<string, LucideIcon> = {
  sprout: Sprout,
  flask: FlaskConical,
  wheat: Wheat,
  disc: Disc,
  sparkles: Sparkles,
  landmark: Landmark,
  building: Building2,
  droplets: Droplets,
  beaker: Beaker,
  flame: Flame,
  shield: ShieldCheck,
  filter: Filter,
  pen: PenTool,
  palette: Palette,
  fuel: Fuel,
  file: FileText,
  paintbrush: Paintbrush,
  layers: Layers,
  circle: CircleDot,
  scissors: Scissors,
  zap: Zap,
  battery: BatteryCharging,
};

export function SectorsGrid() {
  const [category, setCategory] = useState<string>("All Sectors");
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    if (category === "All Sectors") return sectorCatalog;
    return sectorCatalog.filter((s) => s.category === category);
  }, [category]);

  const displayed = category === "All Sectors" && !expanded ? filtered.slice(0, 8) : filtered;
  const remaining = filtered.length - displayed.length;

  return (
    <section id="applications" className="relative bg-ivory pb-20 pt-10 text-midnight lg:pb-24 lg:pt-14">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow !text-[#9a7040]">Application Spectrum</p>
          <h2 className="mt-4 font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.01em] text-midnight">
            Industries We <span className="italic text-[#9a7040]">Empower</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-[1.65] text-midnight/75">
            Delivering precision-graded mineral solutions across 22 industrial applications and manufacturing value chains.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Filter application sectors">
          {sectorCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setExpanded(false);
                }}
                aria-pressed={active}
                className={`rounded-full border px-4 py-1.5 text-[0.76rem] font-medium tracking-[0.02em] transition ${
                  active
                    ? "border-midnight bg-midnight text-ivory shadow-sm"
                    : "border-midnight/15 bg-transparent text-midnight/70 hover:border-midnight/40 hover:text-midnight"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive 1 -> 2 -> 3 -> 4 Column Photo Card Grid */}
        <ul data-reveal className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {displayed.map((s) => {
            const Icon = sectorIcons[s.icon] ?? Layers;
            return (
              <li key={s.key}>
                <Link
                  href={`/enquiry?mineral=${encodeURIComponent(s.primaryMineral)}`}
                  aria-label={`${s.name} — enquire about ${s.minerals}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-xl border border-midnight/12 bg-midnight shadow-[0_18px_38px_-26px_rgba(9,24,36,0.55)] transition duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_28px_50px_-24px_rgba(9,24,36,0.65)]"
                >
                  <ImageSlot src={assets.sectors[s.key]} alt={`${s.name} mineral application`} zoom className="h-full w-full" />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-midnight/15 transition-opacity duration-500 group-hover:opacity-90"
                    aria-hidden
                  />

                  <span className="absolute right-4 top-3.5 font-sans text-[0.7rem] font-medium tracking-[0.18em] text-ivory/80 transition-colors group-hover:text-gold">
                    {s.id}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <div className="min-w-0">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gold/40 bg-midnight/75 text-gold backdrop-blur-sm transition duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-midnight">
                        <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                      </span>
                      <h3 className="mt-3 font-sans text-[1rem] font-semibold leading-[1.2] text-ivory">
                        {s.name}
                      </h3>
                      <p className="mt-1 truncate font-sans text-[0.7rem] tracking-[0.04em] text-gold/90">
                        {s.minerals}
                      </p>
                    </div>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ivory/25 text-ivory/80 transition duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-midnight">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {category === "All Sectors" && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-midnight/25 bg-[#FAF6F0] px-6 py-2.5 text-sm font-medium text-midnight transition hover:border-gold hover:bg-gold/15"
            >
              {expanded ? "Show Featured 8 Sectors" : `Explore All ${filtered.length} Applications (+${remaining})`}
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
