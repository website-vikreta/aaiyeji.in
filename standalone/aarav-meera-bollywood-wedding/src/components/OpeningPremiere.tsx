"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FastForward } from "lucide-react";
import { premiereData } from "@/data/wedding";

interface OpeningPremiereProps {
  open: boolean;
  onEnter: () => void;
}

/**
 * Movie Premiere Opening Sequence:
 * 1. Dark screen -> vintage 35mm countdown (3, 2, 1)
 * 2. Subtle soundless film projector flicker beam
 * 3. "AAIYEJI PICTURES PRESENTS"
 * 4. Vintage theatre illuminates behind pleated deep burgundy velvet curtains
 * 5. Curtains glide apart smoothly
 * 6. Oversized reveal: "AARAV & MEERA" + "THE BIGGEST LOVE STORY OF THE YEAR."
 * 7. "ENTER THE CELEBRATION" interaction (plus instant Skip Intro anytime!)
 */
export function OpeningPremiere({ open, onEnter }: OpeningPremiereProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const countdownRef = useRef<HTMLDivElement>(null);
  const presentsRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const stageBgRef = useRef<HTMLImageElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [count, setCount] = useState(3);
  const [ready, setReady] = useState(false);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useGSAP(
    () => {
      if (open) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setCount(3);
      setReady(false);
      setEntering(false);

      if (prefersReduced) {
        gsap.set(countdownRef.current, { opacity: 0, display: "none" });
        gsap.set(presentsRef.current, { opacity: 0, display: "none" });
        gsap.set(leftCurtainRef.current, { xPercent: -94 });
        gsap.set(rightCurtainRef.current, { xPercent: 94 });
        gsap.set(revealRef.current, { opacity: 1, y: 0, pointerEvents: "auto" });
        gsap.set(stageBgRef.current, { opacity: 0.72, scale: 1 });
        setReady(true);
        return;
      }

      const tl = gsap.timeline();
      tlRef.current = tl;

      gsap.set(stageBgRef.current, { opacity: 0, scale: 1.08 });
      gsap.set(presentsRef.current, { opacity: 0, y: 12, display: "flex" });
      gsap.set(revealRef.current, { opacity: 0, y: 20, pointerEvents: "none" });
      gsap.set(leftCurtainRef.current, { xPercent: 0 });
      gsap.set(rightCurtainRef.current, { xPercent: 0 });
      gsap.set(countdownRef.current, { opacity: 1, display: "flex" });

      // Vintage 3-2-1 film countdown (brisk 0.55s per beat)
      tl.call(() => setCount(3))
        .to({}, { duration: 0.55 })
        .call(() => setCount(2))
        .to({}, { duration: 0.55 })
        .call(() => setCount(1))
        .to({}, { duration: 0.55 })
        .to(countdownRef.current, { opacity: 0, duration: 0.25, display: "none" })
        // "AAIYEJI PICTURES PRESENTS"
        .to(presentsRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" })
        .to({}, { duration: 0.85 })
        .to(presentsRef.current, {
          opacity: 0,
          y: -10,
          duration: 0.45,
          ease: "power2.in",
          display: "none",
        })
        // Illuminate vintage theatre + part deep burgundy velvet curtains
        .to(stageBgRef.current, { opacity: 0.78, scale: 1, duration: 1.6, ease: "power2.out" })
        .to(
          leftCurtainRef.current,
          { xPercent: -92, duration: 1.55, ease: "power3.inOut" },
          "<"
        )
        .to(
          rightCurtainRef.current,
          { xPercent: 92, duration: 1.55, ease: "power3.inOut" },
          "<"
        )
        // Reveal couple's oversized premiere title
        .to(
          revealRef.current,
          { opacity: 1, y: 0, pointerEvents: "auto", duration: 1.0, ease: "power3.out" },
          "-=0.7"
        )
        .call(() => setReady(true));

      return () => {
        tl.kill();
      };
    },
    { scope: rootRef, dependencies: [open] }
  );

  const handleSkip = () => {
    tlRef.current?.progress(1);
    gsap.set([countdownRef.current, presentsRef.current], { opacity: 0, display: "none" });
    gsap.set(leftCurtainRef.current, { xPercent: -92 });
    gsap.set(rightCurtainRef.current, { xPercent: 92 });
    gsap.set(stageBgRef.current, { opacity: 0.78, scale: 1 });
    gsap.set(revealRef.current, { opacity: 1, y: 0, pointerEvents: "auto" });
    setReady(true);
  };

  const handleEnter = () => {
    if (entering) return;
    setEntering(true);
    tlRef.current?.kill();

    if (!rootRef.current) {
      document.body.style.overflow = "";
      onEnter();
      return;
    }

    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.inOut",
      onComplete: () => {
        document.body.style.overflow = "";
        onEnter();
      },
    });
  };

  if (open) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Bollywood wedding premiere opening"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-cinema"
    >
      {/* Vintage illuminated theatre background */}
      <img
        ref={stageBgRef}
        src={premiereData.assets.theatreStage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,16,28,0.28)_0%,rgba(19,13,16,0.88)_78%)]"
      />

      {/* Soundless projector flicker beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(232,215,184,0.14)_0%,transparent_72%)] animate-projector-flicker"
      />

      {/* Pleated deep burgundy velvet curtains */}
      <div
        ref={leftCurtainRef}
        className="velvet-curtain pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 border-r border-gold/45 will-change-transform"
      >
        <div className="absolute inset-y-0 right-1 w-1.5 bg-gradient-to-b from-gold/30 via-gold/70 to-gold/30" />
      </div>
      <div
        ref={rightCurtainRef}
        className="velvet-curtain pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 border-l border-gold/45 will-change-transform"
      >
        <div className="absolute inset-y-0 left-1 w-1.5 bg-gradient-to-b from-gold/30 via-gold/70 to-gold/30" />
      </div>

      {/* Skip Intro Button */}
      {!ready && (
        <button
          type="button"
          onClick={handleSkip}
          className="fixed right-5 top-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-cinema/80 px-4 py-1.5 font-condensed text-[11px] uppercase tracking-[0.22em] text-champagne backdrop-blur-sm transition hover:border-gold hover:bg-burgundy"
        >
          <span>Skip Intro</span>
          <FastForward className="h-3 w-3" />
        </button>
      )}

      {/* Stage 1: Vintage 35mm Countdown Leader */}
      <div
        ref={countdownRef}
        className="pointer-events-none relative z-30 flex flex-col items-center justify-center"
        aria-live="polite"
      >
        <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-2 border-champagne/65 sm:h-52 sm:w-52">
          <div className="absolute inset-3 rounded-full border border-champagne/35" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-champagne/35" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-champagne/35" />
          <span className="font-condensed text-7xl font-light text-champagne sm:text-8xl">
            {count}
          </span>
        </div>
        <p className="mt-6 font-condensed text-[11px] uppercase tracking-[0.36em] text-gold/80">
          Picture Start
        </p>
      </div>

      {/* Stage 2: Aaiyeji Pictures Presents */}
      <div
        ref={presentsRef}
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center opacity-0"
      >
        <p className="font-condensed text-sm uppercase tracking-[0.44em] text-gold sm:text-base">
          {premiereData.presentsLine}
        </p>
        <div className="gold-rule mt-4 w-40" />
      </div>

      {/* Stage 3: Revealed Premiere Title */}
      <div
        ref={revealRef}
        className="pointer-events-none relative z-30 mx-auto flex max-w-4xl flex-col items-center px-6 text-center opacity-0"
      >
        <p className="font-condensed text-xs uppercase tracking-[0.4em] text-gold sm:text-sm">
          {premiereData.presentsLine}
        </p>
        <h1 className="marquee-gold-text mt-4 font-serif text-5xl font-semibold tracking-wide sm:text-7xl md:text-8xl">
          {premiereData.couple.groom.toUpperCase()} &amp; {premiereData.couple.bride.toUpperCase()}
        </h1>
        <p className="mt-4 font-condensed text-sm uppercase tracking-[0.32em] text-champagne sm:text-base">
          {premiereData.tagline}
        </p>
        <p className="mt-2 font-serif text-base italic text-ivory/75">
          {premiereData.dates.weddingDate} · {premiereData.dates.city}
        </p>

        <button
          type="button"
          onClick={handleEnter}
          disabled={entering}
          className="cursor-pointer mt-9 rounded-full border border-gold bg-velvet/90 px-9 py-3.5 font-condensed text-xs uppercase tracking-[0.3em] text-ivory transition duration-300 hover:bg-gold hover:text-cinema focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cinema disabled:opacity-70"
        >
          {entering ? "Opening…" : "Enter the Celebration"}
        </button>
      </div>
    </div>
  );
}
