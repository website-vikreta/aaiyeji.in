"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { weddingConfig } from "@/data/wedding";

interface OpeningGateProps {
  isOpen: boolean;
  onComplete: () => void;
}

/**
 * Bespoke palace garden gateway opening sequence:
 * - Handcrafted Mughal jali lattice double doors over the watercolor hero archway.
 * - Interactive antique-gold wax seal button (`M & A`).
 * - Click/tap animates the seal, parts the ornate doors, and gently reveals the courtyard.
 */
export function OpeningGate({ isOpen, onComplete }: OpeningGateProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLImageElement>(null);
  const [opening, setOpening] = useState(false);

  // Lock page scroll while gate covers viewport
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Reset refs cleanly when replaying the gate
  useEffect(() => {
    if (!isOpen) {
      setOpening(false);
      if (leftDoorRef.current) gsap.set(leftDoorRef.current, { xPercent: 0, rotateY: 0, opacity: 1 });
      if (rightDoorRef.current) gsap.set(rightDoorRef.current, { xPercent: 0, rotateY: 0, opacity: 1 });
      if (sealRef.current) gsap.set(sealRef.current, { scale: 1, opacity: 1, rotate: 0 });
      if (labelRef.current) gsap.set(labelRef.current, { opacity: 1, y: 0 });
      if (backdropRef.current) gsap.set(backdropRef.current, { scale: 1.09, opacity: 0.92 });
      if (rootRef.current) gsap.set(rootRef.current, { opacity: 1, pointerEvents: "auto" });
    }
  }, [isOpen]);

  const handleOpen = () => {
    if (opening || isOpen) return;
    setOpening(true);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 768;

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        onComplete();
      },
    });

    if (prefersReduced) {
      tl.to(rootRef.current, { opacity: 0, duration: 0.4, ease: "power1.out" });
      return;
    }

    // 1. Tactile wax seal press + shimmer lift
    tl.to(labelRef.current, {
      opacity: 0,
      y: 12,
      duration: 0.35,
      ease: "power2.in",
    })
      .to(
        sealRef.current,
        {
          scale: 0.9,
          duration: 0.16,
          ease: "power2.in",
        },
        "<"
      )
      .to(sealRef.current, {
        scale: 1.24,
        opacity: 0,
        rotate: -8,
        duration: 0.55,
        ease: "power3.out",
      })
      // 2. Part palace doors (subtle 3D swing on desktop, silky slide on mobile)
      .to(
        leftDoorRef.current,
        isDesktop
          ? {
              xPercent: -98,
              rotateY: 18,
              duration: 1.35,
              ease: "power3.inOut",
            }
          : {
              xPercent: -104,
              duration: 1.05,
              ease: "power3.inOut",
            },
        "-=0.22"
      )
      .to(
        rightDoorRef.current,
        isDesktop
          ? {
              xPercent: 98,
              rotateY: -18,
              duration: 1.35,
              ease: "power3.inOut",
            }
          : {
              xPercent: 104,
              duration: 1.05,
              ease: "power3.inOut",
            },
        "<"
      )
      // 3. Gently glide the watercolor garden archway forward
      .to(
        backdropRef.current,
        {
          scale: 1,
          opacity: 1,
          duration: 1.45,
          ease: "power2.out",
        },
        "<"
      )
      // 4. Dissolve overlay smoothly into the live hero portal
      .to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          pointerEvents: "none",
        },
        "-=0.28"
      );
  };

  if (isOpen) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-ivory"
      style={{ perspective: "1400px" }}
    >
      {/* Underlying watercolor palace archway visible as doors part */}
      <img
        ref={backdropRef}
        src={weddingConfig.assets.heroArchway}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.09] object-cover object-center opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ivory/20 via-ivory/10 to-ivory/40"
      />

      {/* Left Palace Door */}
      <div
        ref={leftDoorRef}
        className="absolute inset-y-0 left-0 z-10 flex w-1/2 origin-left flex-col justify-between overflow-hidden border-r border-gold/55 bg-[#F7EFE2] shadow-[16px_0_48px_rgba(43,36,30,0.18)]"
      >
        <div className="paper-vignette absolute inset-0" />
        {/* Corner floral watercolor accents */}
        <img
          src={weddingConfig.assets.corners.roseBell}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 w-28 opacity-90 sm:w-44 md:w-56"
        />
        <img
          src={weddingConfig.assets.corners.roseGold}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-24 -scale-y-100 opacity-85 sm:w-40 md:w-52"
        />
        {/* Decorative Mughal arch filigree panel on left door */}
        <svg
          viewBox="0 0 320 640"
          className="pointer-events-none absolute right-0 top-1/2 h-[88%] max-h-[680px] w-full max-w-[320px] -translate-y-1/2"
          style={{ color: "rgba(185, 154, 98, 0.42)" }}
          fill="none"
          preserveAspectRatio="xMaxYMid meet"
          aria-hidden="true"
        >
          <path
            d="M320 40 H112 C64 40 36 78 36 128 V600 H320"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M320 62 H124 C84 62 58 96 58 140 V578 H320"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          {/* Subtle jali diamond lattice on lower outer panel */}
          <path
            d="M170 330 L210 370 L170 410 L130 370 Z M170 410 L210 450 L170 490 L130 450 Z"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.55"
          />
        </svg>
        <div className="absolute inset-y-8 right-3 w-[1px] bg-gradient-to-b from-transparent via-gold/45 to-transparent" />
      </div>

      {/* Right Palace Door */}
      <div
        ref={rightDoorRef}
        className="absolute inset-y-0 right-0 z-10 flex w-1/2 origin-right flex-col justify-between overflow-hidden border-l border-gold/55 bg-[#F7EFE2] shadow-[-16px_0_48px_rgba(43,36,30,0.18)]"
      >
        <div className="paper-vignette absolute inset-0" />
        <img
          src={weddingConfig.assets.corners.roseBell}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 w-28 -scale-x-100 opacity-90 sm:w-44 md:w-56"
        />
        <img
          src={weddingConfig.assets.corners.roseGold}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-24 -scale-x-100 -scale-y-100 opacity-85 sm:w-40 md:w-52"
        />
        <svg
          viewBox="0 0 320 640"
          className="pointer-events-none absolute left-0 top-1/2 h-[88%] max-h-[680px] w-full max-w-[320px] -translate-y-1/2 -scale-x-100"
          style={{ color: "rgba(185, 154, 98, 0.42)" }}
          fill="none"
          preserveAspectRatio="xMaxYMid meet"
          aria-hidden="true"
        >
          <path
            d="M320 40 H112 C64 40 36 78 36 128 V600 H320"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M320 62 H124 C84 62 58 96 58 140 V578 H320"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <path
            d="M170 330 L210 370 L170 410 L130 370 Z M170 410 L210 450 L170 490 L130 450 Z"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.55"
          />
        </svg>
        <div className="absolute inset-y-8 left-3 w-[1px] bg-gradient-to-b from-transparent via-gold/45 to-transparent" />
      </div>

      {/* Center Invitation Seal & Calligraphy Prompt */}
      <div className="relative z-20 flex flex-col items-center px-6 py-6 text-center">
        <div ref={labelRef} className="mb-6 flex flex-col items-center sm:mb-8">
          <span className="mb-3 font-sans text-[10px] uppercase tracking-[0.38em] text-sage-deep sm:text-[11px]">
            {weddingConfig.invitation.invocation}
          </span>
          <h1 className="font-script text-5xl text-espresso sm:text-7xl">
            {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
          </h1>
          <p className="mt-2 font-display text-[11px] uppercase tracking-[0.32em] text-espresso-muted sm:text-xs">
            {weddingConfig.dates.displayRange} · {weddingConfig.dates.city}
          </p>
        </div>

        <button
          ref={sealRef}
          type="button"
          onClick={handleOpen}
          disabled={opening}
          aria-label="Break wax seal and open palace gates"
          className="wax-seal-surface group relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ivory sm:h-32 sm:w-32"
        >
          {/* Outer scalloped ring */}
          <span
            aria-hidden="true"
            className="absolute inset-2 rounded-full border border-ivory/45 transition-transform duration-700 group-hover:rotate-12"
          />
          <span
            aria-hidden="true"
            className="absolute inset-3.5 rounded-full border border-dashed border-ivory/35"
          />
          <span className="relative z-10 flex flex-col items-center leading-none text-ivory">
            <span className="font-script text-3xl sm:text-[34px]">
              {weddingConfig.couple.bride[0]}&amp;{weddingConfig.couple.groom[0]}
            </span>
            <span className="mt-1 font-sans text-[8px] uppercase tracking-[0.28em] text-ivory/90">
              Open
            </span>
          </span>
          {/* Subtle ambient ring pulse */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 rounded-full border border-gold/45 opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
          />
        </button>

        <p className="mt-7 font-serif text-sm italic tracking-wide text-espresso-muted sm:text-base">
          Tap the seal to enter the garden
        </p>
      </div>
    </div>
  );
}
