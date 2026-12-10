"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import { HeroArt } from "./HeroArt";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Wave } from "@/components/ui/Wave";
import { assets } from "@/config/assets";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const lines = ["Minerals That", "Build Industries.", "Possibilities That", "Build Tomorrow."];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const [video, setVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [useBgVideo, setUseBgVideo] = useState(false);
  const [bgVideoReady, setBgVideoReady] = useState(false);
  const [bgVideoFailed, setBgVideoFailed] = useState(false);

  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 768px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const shouldPlay = desktopMq.matches && !motionMq.matches;
      setUseBgVideo(shouldPlay);
      if (!shouldPlay) setBgVideoReady(false);
    };
    update();
    desktopMq.addEventListener("change", update);
    motionMq.addEventListener("change", update);
    return () => {
      desktopMq.removeEventListener("change", update);
      motionMq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const el = bgVideoRef.current;
    if (!useBgVideo || bgVideoFailed || !el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.play().catch(() => {});
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.muted = true;
          el.play().catch(() => {});
        }
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [useBgVideo, bgVideoFailed]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(q("[data-art]"), { scale: 1.08, autoAlpha: 0, duration: 2.2, ease: "power2.out" }, 0)
        .from(q("[data-eyebrow]"), { autoAlpha: 0, y: 12, duration: 1 }, 0.5)
        .from(q("[data-line-inner]"), { yPercent: 110, duration: 1.3, stagger: 0.14 }, 0.6)
        .from(q("[data-hero-sub]"), { autoAlpha: 0, y: 18, duration: 1, stagger: 0.12 }, 1.5);

      q("[data-layer]").forEach((el) => {
        const s = Number(el.getAttribute("data-layer"));
        gsap.to(el, { y: s * 320, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!video) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setVideo(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [video]);

  return (
    <section ref={root} className="relative isolate min-h-[100svh] overflow-hidden bg-midnight pb-28 pt-28 sm:min-h-[760px] lg:pb-36 lg:pt-36">
      <div data-art className="absolute inset-x-0 bottom-0 top-[40%] -z-10 md:top-0">
        <ImageSlot
          src={assets.heroImage}
          alt="Mineral formation in front of snow-capped mountains"
          priority
          imgClassName="object-[62%_center] md:object-center"
          className="h-full w-full"
        >
          <HeroArt />
        </ImageSlot>
        {useBgVideo && !bgVideoFailed && (
          <video
            ref={bgVideoRef}
            src={assets.heroBackgroundVideo}
            poster={assets.heroImage}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onCanPlay={() => {
              const el = bgVideoRef.current;
              if (el) {
                el.muted = true;
                el.play().catch(() => {});
              }
              setBgVideoReady(true);
            }}
            onError={() => setBgVideoFailed(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              bgVideoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight from-35% via-midnight/80 via-55% to-midnight/15 md:bg-gradient-to-r md:from-midnight md:from-0% md:via-midnight/65 md:via-50% md:to-transparent md:[mask-image:linear-gradient(to_right,black_35%,transparent_80%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-midnight/80 to-transparent" />

      <div className="container-x relative">
        <p data-eyebrow className="eyebrow mb-5">Premium Industrial Minerals</p>
        <h1 className="max-w-[16ch] font-serif text-[clamp(2.25rem,4.9vw,4.5rem)] leading-[1.03] tracking-[-0.015em] text-ivory">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.06em]">
              <span data-line-inner className={`block ${i > 1 ? "font-normal italic text-gold" : "font-medium"}`}>{l}</span>
            </span>
          ))}
        </h1>
        <p data-hero-sub className="mt-6 max-w-[34ch] text-[0.95rem] leading-[1.65] text-ivory/80">
          High-quality mineral solutions for industries that move the world.
        </p>
        <div data-hero-sub className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="#products" className="btn-gold">Explore Our Minerals <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <button type="button" onClick={() => setVideo(true)} className="group inline-flex items-center gap-3 text-sm text-ivory/90 transition hover:text-gold">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-ivory/35 transition group-hover:border-gold group-hover:text-gold"><Play className="h-4 w-4 translate-x-px" aria-hidden /></span>
            Watch Overview
          </button>
        </div>
        <p data-hero-sub className="mt-10 flex max-w-xl flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.72rem] uppercase tracking-[0.18em] text-ivory/75">
          <span>Calcite · Kaolin · Dolomite · Talc · Silica</span>
          <span aria-hidden className="text-gold/60">/</span>
          <span>24 – 2500 Mesh</span>
          <span aria-hidden className="text-gold/60">/</span>
          <span>Pan-India Bulk &amp; Bagged Supply</span>
        </p>
      </div>

      <Wave fill="#F2E9E0" />

      {video && (
        <div role="dialog" aria-modal="true" aria-label="Company overview video" className="fixed inset-0 z-[60] grid place-items-center bg-midnight/95 p-4">
          <button type="button" onClick={() => setVideo(false)} aria-label="Close video" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold"><X className="h-5 w-5" /></button>
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-gold/20 bg-navy">
            {videoFailed ? (
              <p className="grid aspect-video place-items-center px-6 text-center font-serif text-2xl text-ivory/80">The overview film will appear here once it is added.</p>
            ) : (
              <video src={assets.heroVideo} controls autoPlay playsInline onError={() => setVideoFailed(true)} className="aspect-video w-full" />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
