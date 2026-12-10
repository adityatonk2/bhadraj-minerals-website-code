"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { MineralArt } from "@/components/ui/MineralArt";
import { assets } from "@/config/assets";
import { industries, products } from "@/config/site";

export function Products() {
  const [industry, setIndustry] = useState<string>("All");
  const [selectedSlug, setSelectedSlug] = useState<string>(products[0].slug);

  const visibleProducts = useMemo(() => {
    if (industry === "All") return products;
    return products.filter((p) => (p.applications as readonly string[]).includes(industry));
  }, [industry]);

  const active = useMemo(() => {
    return visibleProducts.find((p) => p.slug === selectedSlug) ?? visibleProducts[0] ?? products[0];
  }, [visibleProducts, selectedSlug]);

  function chooseIndustry(next: string) {
    setIndustry(next);
    const matches = next === "All" ? products : products.filter((p) => (p.applications as readonly string[]).includes(next));
    if (matches.length > 0 && !matches.some((p) => p.slug === selectedSlug)) {
      setSelectedSlug(matches[0].slug);
    }
  }

  return (
    <section id="products" className="relative bg-ivory pb-28 pt-8 text-midnight lg:pb-40 lg:pt-12">
      <div className="container-x">
        <p className="eyebrow !text-[#9a7040]" data-reveal>Our Mineral Portfolio</p>
        <div className="mt-4 flex items-end gap-6">
          <h2 className="font-serif text-[clamp(2rem,3.8vw,3rem)] font-medium leading-[1.04] tracking-[-0.01em]" data-reveal>
            Pure. Micronized. Engineered.
          </h2>
          <span data-line className="mb-2 hidden h-px flex-1 bg-midnight/15 md:block" />
          <Link href="/enquiry" className="mb-1 hidden shrink-0 items-center gap-2 text-[0.8125rem] font-medium tracking-[0.02em] transition hover:text-[#9a7040] md:inline-flex">
            Request Technical Data <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        {/* Industry Filter Bar (B2B Grade Finder) */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter minerals by industry">
          {["All", ...industries].map((ind) => {
            const on = industry === ind;
            return (
              <button
                key={ind}
                type="button"
                onClick={() => chooseIndustry(ind)}
                aria-pressed={on}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[0.75rem] font-medium tracking-[0.02em] transition ${
                  on
                    ? "border-midnight bg-midnight text-ivory"
                    : "border-midnight/15 bg-transparent text-midnight/70 hover:border-midnight/40 hover:text-midnight"
                }`}
              >
                {ind === "All" ? "All Minerals" : ind}
              </button>
            );
          })}
        </div>

        {/* Specimen Grid */}
        <ul data-reveal className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {visibleProducts.map((p, i) => {
            const isSelected = active.slug === p.slug;
            const spanLast = visibleProducts.length === 5 && i === 4;
            return (
              <li key={p.slug} className={spanLast ? "col-span-2 md:col-span-1" : ""}>
                <button
                  type="button"
                  onClick={() => setSelectedSlug(p.slug)}
                  aria-pressed={isSelected}
                  className={`group relative flex h-full w-full flex-col overflow-hidden rounded-lg border text-left transition duration-500 hover:-translate-y-1 ${
                    isSelected
                      ? "border-gold bg-white shadow-[0_24px_44px_-24px_rgba(9,24,36,0.45)]"
                      : "border-midnight/10 bg-[#FAF5EE] shadow-[0_14px_34px_-26px_rgba(9,24,36,0.42)] hover:border-gold/60 hover:shadow-[0_24px_44px_-24px_rgba(9,24,36,0.5)]"
                  }`}
                >
                  <div className={`relative w-full shrink-0 overflow-hidden bg-midnight/5 ${spanLast ? "aspect-[16/9] md:aspect-[5/4]" : "aspect-[5/4]"}`}>
                    <ImageSlot src={assets.products[p.slug]} alt={`${p.name} mineral specimen`} zoom className="h-full w-full">
                      <div className={`absolute inset-0 bg-gradient-to-b ${p.bg}`} />
                      <MineralArt variant={p.art} tone={p.tone} shade={p.shade} />
                    </ImageSlot>
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-midnight/10" aria-hidden />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3 border-t border-midnight/[0.06] px-4 py-3.5">
                    <div className="min-w-0">
                      <h3 className="font-serif text-[1.18rem] font-medium leading-[1.1] text-midnight">{p.name}</h3>
                      <p className="mt-1 truncate font-sans text-[0.68rem] tracking-[0.06em] text-midnight/55">{p.formula} · {p.mesh.split("·")[0].trim()}</p>
                    </div>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition duration-300 ${
                        isSelected
                          ? "border-gold bg-gold text-midnight"
                          : "border-midnight/20 text-midnight/75 group-hover:border-gold group-hover:bg-gold group-hover:text-midnight"
                      }`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </div>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold transition-transform duration-500 ${
                      isSelected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                    aria-hidden
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Integrated Technical Specification Panel */}
        <div className="mt-8 rounded-xl border border-midnight/12 bg-[#FAF6F0] p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr_auto] lg:items-center lg:gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#9a7040]">
                  Selected Specification
                </span>
                <span className="h-3 w-px bg-midnight/20" aria-hidden />
                <span className="font-sans text-[0.75rem] font-medium text-midnight/70">{active.formula}</span>
              </div>
              <h3 className="mt-2.5 font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] font-medium leading-[1.08] text-midnight">
                {active.name}
              </h3>
              <p className="mt-3 max-w-[52ch] text-[0.9rem] leading-[1.6] text-midnight/75">
                {active.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-midnight/10 pt-4 text-[0.78rem] text-midnight/75">
                <span><strong className="font-semibold text-midnight">Mesh Range:</strong> {active.mesh}</span>
                <span><strong className="font-semibold text-midnight">Profile:</strong> {active.purity}</span>
                <span><strong className="font-semibold text-midnight">Supply:</strong> {active.packaging}</span>
              </div>
            </div>

            <div className="border-t border-midnight/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-midnight/55">
                Functional Performance
              </p>
              <ul className="mt-3 space-y-2.5">
                {active.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[0.85rem] leading-snug text-midnight/85">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a7040]" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {active.applications.map((app) => (
                  <span key={app} className="rounded border border-midnight/12 bg-ivory px-2.5 py-0.5 text-[0.7rem] font-medium text-midnight/75">
                    {app}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <Link href={`/enquiry?mineral=${encodeURIComponent(active.name)}`} className="btn-gold">
                Request Sample / TDS <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/enquiry" className="text-[0.78rem] font-medium text-midnight/70 transition hover:text-[#9a7040]">
                Compare custom mesh grades →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
