"use client";
import { useEffect, useRef } from "react";
import { assets } from "@/config/assets";

export function ShowcaseFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!motionMq.matches) {
      el.play().catch(() => {});
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !motionMq.matches) {
          el.muted = true;
          el.play().catch(() => {});
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-label="Bhadraj Minerals in everyday life" className="relative bg-ivory pb-8 pt-2 text-midnight lg:pb-12 lg:pt-4">
      <div className="container-x">
        <div
          data-reveal
          className="relative aspect-[848/336] w-full overflow-hidden rounded-xl border border-midnight/15 bg-midnight shadow-[0_24px_60px_-30px_rgba(9,24,36,0.45)]"
        >
          <video
            ref={videoRef}
            src={assets.showcaseVideo}
            poster={assets.heroImage}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
