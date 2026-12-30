"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { weddingData } from "@/data/wedding";

gsap.registerPlugin(ScrollTrigger);

interface PillarWipeProps {
  label: string;
  roman: string;
}

/**
 * Signature Architectural Pillar Wipe Transition:
 * Sweeps carved palace colonnade silhouettes across the frame edge during scroll,
 * evoking walking past sandstone pillars into the next illuminated courtyard.
 */
export function PillarWipe({ label, roman }: PillarWipeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 0.7,
          },
        });
        tl.fromTo(leftRef.current, { xPercent: -72 }, { xPercent: -12, ease: "power1.inOut" }, 0)
          .fromTo(rightRef.current, { xPercent: 72 }, { xPercent: 12, ease: "power1.inOut" }, 0)
          .fromTo(centerRef.current, { opacity: 0.25, scale: 0.94 }, { opacity: 1, scale: 1, ease: "power1.out" }, 0.15)
          .to(leftRef.current, { xPercent: -84, ease: "power1.inOut" }, 0.55)
          .to(rightRef.current, { xPercent: 84, ease: "power1.inOut" }, 0.55);
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div
      ref={wrapRef}
      className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-navy-deep sm:h-60"
      aria-hidden="true"
    >
      {/* Subtle royal architectural pillar silhouettes framing both edges */}
      <div
        ref={leftRef}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-3/4 border-r border-champagne/30 bg-gradient-to-r from-[#04070F] via-[#101C33] to-[#1A2842] shadow-[24px_0_64px_rgba(0,0,0,0.85)]"
      >
        <div className="absolute inset-y-6 right-5 w-px bg-champagne/25" />
      </div>
      <div
        ref={rightRef}
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 translate-x-3/4 border-l border-champagne/30 bg-gradient-to-l from-[#04070F] via-[#101C33] to-[#1A2842] shadow-[-24px_0_64px_rgba(0,0,0,0.85)]"
      >
        <div className="absolute inset-y-6 left-5 w-px bg-champagne/25" />
      </div>

      {/* Centered chapter marker */}
      <div ref={centerRef} className="relative z-10 flex flex-col items-center px-4 text-center">
        <span className="font-display text-xs tracking-[0.4em] text-champagne">{roman}</span>
        <img
          src={weddingData.assets.ornaments.dividerTop}
          alt=""
          loading="lazy"
          className="my-2 w-44 opacity-85 sm:w-56"
        />
        <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-ivory-muted">
          {label}
        </span>
      </div>
    </div>
  );
}
