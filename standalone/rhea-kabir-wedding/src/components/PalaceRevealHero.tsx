"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";
import { weddingData } from "@/data/wedding";

gsap.registerPlugin(ScrollTrigger);

interface PalaceRevealHeroProps {
  replayKey: number;
}

/**
 * Website 02 Highlight: Progressive Palace Illumination + 2.5D Architectural Depth
 * 1. Begins in near-total midnight darkness.
 * 2. A single warm golden spark blooms in the central palace doorway.
 * 3. Individual brass palace lanterns & balcony pools illuminate progressively.
 * 4. The palace emerges from shadow with a slow cinematic camera push.
 * 5. Couple's editorial serif names fade in through champagne-gold light.
 * 6. Interactive "Enter the Celebration" CTA smoothly glides into the invitation.
 */
export function PalaceRevealHero({ replayKey }: PalaceRevealHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const darkVeilRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);
  const palaceRef = useRef<HTMLImageElement>(null);
  const lanternLeftRef = useRef<HTMLImageElement>(null);
  const lanternRightRef = useRef<HTMLImageElement>(null);
  const poolLeftRef = useRef<HTMLDivElement>(null);
  const poolRightRef = useRef<HTMLDivElement>(null);
  const poolCenterRef = useRef<HTMLDivElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);
  const depthLayerRef = useRef<HTMLDivElement>(null);

  // Opening illumination sequence (re-runs whenever user clicks "Replay Opening")
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        // Reset initial pitch-dark stage
        gsap.set(darkVeilRef.current, { opacity: 0.96 });
        gsap.set(sparkRef.current, { opacity: 0, scale: 0.35 });
        gsap.set(palaceRef.current, { scale: 1.15, filter: "brightness(0.28) contrast(1.08)" });
        gsap.set([poolLeftRef.current, poolRightRef.current, poolCenterRef.current], { opacity: 0, scale: 0.7 });
        gsap.set([lanternLeftRef.current, lanternRightRef.current], { opacity: 0, y: -28 });
        gsap.set(".hero-title-el", { opacity: 0, y: 22 });

        // 1. Distant golden spark awakens
        tl.to(sparkRef.current, { opacity: 1, scale: 1, duration: 1.0, delay: 0.35 })
          // 2. Central doorway lamp blooms
          .to(poolCenterRef.current, { opacity: 0.72, scale: 1.1, duration: 1.1 }, "-=0.3")
          // 3. Flanking palace balcony pools & hanging lanterns illuminate sequentially
          .to(poolLeftRef.current, { opacity: 0.55, scale: 1, duration: 0.95 }, "-=0.6")
          .to(lanternLeftRef.current, { opacity: 0.96, y: 0, duration: 1.15, ease: "power3.out" }, "<")
          .to(poolRightRef.current, { opacity: 0.55, scale: 1, duration: 0.95 }, "-=0.75")
          .to(lanternRightRef.current, { opacity: 0.96, y: 0, duration: 1.15, ease: "power3.out" }, "<")
          // 4. Palace architecture emerges from midnight shadow + slow cinematic camera push
          .to(
            darkVeilRef.current,
            { opacity: 0.24, duration: 2.2, ease: "power2.inOut" },
            "-=1.25"
          )
          .to(
            palaceRef.current,
            {
              scale: 1.02,
              filter: "brightness(0.92) contrast(1.03)",
              duration: 3.1,
              ease: "power2.out",
            },
            "<"
          )
          .to(sparkRef.current, { opacity: 0, duration: 0.9 }, "-=1.6")
          // 5. Monumental title reveal
          .to(
            ".hero-title-el",
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              stagger: 0.16,
              ease: "power3.out",
            },
            "-=1.8"
          );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(darkVeilRef.current, { opacity: 0.25 });
        gsap.set(palaceRef.current, { scale: 1, filter: "brightness(0.9)" });
        gsap.set([lanternLeftRef.current, lanternRightRef.current], { opacity: 0.95, y: 0 });
        gsap.set(".hero-title-el", { opacity: 1, y: 0 });
        gsap.set(sparkRef.current, { opacity: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [replayKey] }
  );

  // Scroll-controlled 2.5D depth parallax (desktop & lighter mobile)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(palaceRef.current, {
          yPercent: 14,
          scale: 1.14,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
        gsap.to(depthLayerRef.current, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
        gsap.to(titleGroupRef.current, {
          y: -60,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Subtle desktop pointer parallax for 2.5D depth feeling
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ry = (e.clientY / window.innerHeight - 0.5) * 2;
      if (palaceRef.current) {
        gsap.to(palaceRef.current, { x: rx * -10, y: ry * -6, duration: 1.4, ease: "power2.out", overwrite: "auto" });
      }
      if (lanternLeftRef.current) {
        gsap.to(lanternLeftRef.current, { x: rx * 14, y: ry * 8, duration: 1.2, ease: "power2.out", overwrite: "auto" });
      }
      if (lanternRightRef.current) {
        gsap.to(lanternRightRef.current, { x: rx * 14, y: ry * 8, duration: 1.2, ease: "power2.out", overwrite: "auto" });
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const enterCelebration = () => {
    const target = document.getElementById("invitation");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="palace-hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-navy-deep"
    >
      {/* Background Palace Architecture Layer */}
      <img
        ref={palaceRef}
        src={weddingData.assets.heroPalace}
        alt="Grand Rajasthani royal palace illuminated with antique brass lanterns beneath a deep midnight navy sky"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-center will-change-transform"
        fetchPriority="high"
      />

      {/* Atmospheric midnight haze drift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_68%,rgba(214,184,120,0.14)_0%,rgba(20,35,62,0.22)_44%,rgba(8,14,28,0.82)_100%)] animate-haze-drift"
      />

      {/* Progressive Architectural Light Pools */}
      <div
        ref={poolCenterRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C56B]/30 blur-[80px] animate-lantern-glow"
      />
      <div
        ref={poolLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-[18%] top-[54%] hidden h-48 w-48 rounded-full bg-[#E6A94A]/25 blur-[75px] animate-lantern-glow [animation-delay:1.2s] sm:block"
      />
      <div
        ref={poolRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[54%] hidden h-48 w-48 rounded-full bg-[#E6A94A]/25 blur-[75px] animate-lantern-glow [animation-delay:2.1s] sm:block"
      />

      {/* Opening Dark Veil (lifts as palace illuminates) */}
      <div
        ref={darkVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#04070F]"
      />

      {/* First distant golden spark */}
      <div
        ref={sparkRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[57%] z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFE8B0] shadow-[0_0_24px_12px_rgba(214,184,120,0.75)]"
      />

      {/* 2.5D Foreground Hanging Brass Lanterns */}
      <div
        ref={depthLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 will-change-transform"
      >
        <img
          ref={lanternLeftRef}
          src={weddingData.assets.ornaments.lanternTall}
          alt=""
          className="absolute left-3 top-0 w-16 origin-top animate-lantern-sway drop-shadow-[0_18px_32px_rgba(0,0,0,0.7)] sm:left-[7%] sm:w-24 md:w-28 lg:w-32"
        />
        <img
          ref={lanternRightRef}
          src={weddingData.assets.ornaments.lanternRound}
          alt=""
          className="absolute right-3 top-0 w-16 origin-top animate-lantern-sway [animation-delay:1.8s] drop-shadow-[0_18px_32px_rgba(0,0,0,0.7)] sm:right-[7%] sm:w-24 md:w-28 lg:w-32"
        />
      </div>

      {/* Bottom fade into midnight navy section below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-navy via-navy/70 to-transparent"
      />

      {/* Monumental Editorial Cinema Title */}
      <div
        ref={titleGroupRef}
        className="relative z-30 mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 text-center will-change-transform sm:pt-16"
      >
        <p className="hero-title-el font-sans text-[10px] font-medium uppercase tracking-[0.42em] text-champagne sm:text-[11px]">
          {weddingData.dates.city} · {weddingData.dates.range}
        </p>

        <img
          src={weddingData.assets.ornaments.starCenter}
          alt=""
          aria-hidden="true"
          className="hero-title-el my-4 w-7 opacity-90 animate-star-twinkle sm:w-9"
        />

        <h1 className="hero-title-el flex flex-col items-center leading-[0.94] sm:flex-row sm:gap-6">
          <span className="cinema-title-gold font-display text-5xl font-normal tracking-[0.14em] uppercase sm:text-7xl md:text-[92px]">
            {weddingData.couple.bride}
          </span>
          <span className="my-1 font-serif text-3xl italic text-champagne/85 sm:my-0 sm:text-5xl">
            &amp;
          </span>
          <span className="cinema-title-gold font-display text-5xl font-normal tracking-[0.14em] uppercase sm:text-7xl md:text-[92px]">
            {weddingData.couple.groom}
          </span>
        </h1>

        <p className="hero-title-el mt-6 max-w-lg font-serif text-lg italic leading-relaxed text-ivory/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-xl">
          {weddingData.venue.name}
        </p>

        <button
          type="button"
          onClick={enterCelebration}
          className="hero-title-el palace-glow-ring mt-10 inline-flex items-center gap-3 rounded-full bg-navy-deep/75 px-8 py-3.5 font-display text-[11px] uppercase tracking-[0.3em] text-ivory backdrop-blur-sm transition duration-500 hover:bg-champagne hover:text-navy-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
        >
          <span>Enter the Celebration</span>
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
