"use client";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Page-wide scroll reveals + gentle parallax. Skipped entirely for reduced-motion users. */
export function Motion() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.1, overwrite: true }),
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.1);
        gsap.fromTo(el, { yPercent: -speed * 100 }, {
          yPercent: speed * 100, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: 1, transformOrigin: "left center", duration: 1.4, ease: "power2.inOut",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    });
    return () => mm.revert();
  }, []);
  return null;
}
