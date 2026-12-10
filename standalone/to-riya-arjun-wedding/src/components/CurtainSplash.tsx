"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SITE_CONFIG } from "@/content/site";

interface CurtainSplashProps {
  onOpen: () => void;
}

export function CurtainSplash({ onOpen }: CurtainSplashProps) {
  const [removed, setRemoved] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const valanceRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (removed) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [removed]);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      document.body.style.overflow = "";
      setRemoved(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setRemoved(true);
        },
      });

      tl.to(centerCardRef.current, {
        opacity: 0,
        scale: 0.92,
        duration: 0.35,
        ease: "power2.in",
      })
        .to(
          spotlightRef.current,
          {
            opacity: 0.95,
            scale: 1.35,
            duration: 0.7,
            ease: "power2.out",
          },
          "<0.1"
        )
        .to(
          leftCurtainRef.current,
          {
            xPercent: -82,
            scaleX: 0.42,
            duration: 1.15,
            ease: "power3.inOut",
          },
          "<0.15"
        )
        .to(
          rightCurtainRef.current,
          {
            xPercent: 82,
            scaleX: 0.42,
            duration: 1.15,
            ease: "power3.inOut",
          },
          "<"
        )
        .to(
          valanceRef.current,
          {
            yPercent: -100,
            opacity: 0,
            duration: 0.65,
            ease: "power2.in",
          },
          "-=0.45"
        )
        .to(
          rootRef.current,
          {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.25"
        );
    }, rootRef);

    return () => ctx.revert();
  };

  if (removed) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={SITE_CONFIG.splash.buttonLabel}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-cinema-black"
      style={{ height: "100svh" }}
    >
      {/* Stage spotlight glow behind curtains */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(255,200,61,0.32) 0%, rgba(230,57,124,0.16) 35%, rgba(13,10,15,0.96) 76%)",
        }}
      />

      {/* Left red velvet curtain */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="velvet-curtain-left absolute inset-y-0 left-0 w-[52%] origin-left shadow-[inset_-18px_0_32px_rgba(0,0,0,0.65)]"
      >
        {/* Gold tassel rope */}
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col items-center opacity-90">
          <div className="h-16 w-[3px] rounded-full bg-gradient-to-b from-cinema-gold via-amber-300 to-amber-600" />
          <div className="h-3 w-3 rounded-full border border-amber-200 bg-cinema-gold shadow-[0_0_8px_rgba(255,200,61,0.7)]" />
          <div className="mt-0.5 h-7 w-2.5 rounded-b-full bg-gradient-to-b from-cinema-gold to-amber-700" />
        </div>
      </div>

      {/* Right red velvet curtain */}
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="velvet-curtain-right absolute inset-y-0 right-0 w-[52%] origin-right shadow-[inset_18px_0_32px_rgba(0,0,0,0.65)]"
      >
        {/* Gold tassel rope */}
        <div className="absolute left-3 top-1/2 flex -translate-y-1/2 flex-col items-center opacity-90">
          <div className="h-16 w-[3px] rounded-full bg-gradient-to-b from-cinema-gold via-amber-300 to-amber-600" />
          <div className="h-3 w-3 rounded-full border border-amber-200 bg-cinema-gold shadow-[0_0_8px_rgba(255,200,61,0.7)]" />
          <div className="mt-0.5 h-7 w-2.5 rounded-b-full bg-gradient-to-b from-cinema-gold to-amber-700" />
        </div>
      </div>

      {/* Top gold-trimmed velvet valance */}
      <div
        ref={valanceRef}
        aria-hidden="true"
        className="velvet-valance absolute inset-x-0 top-0 z-20 h-14 rounded-b-[40%]"
      />

      {/* Center marquee card */}
      <div
        ref={centerCardRef}
        className="relative z-30 mx-5 w-full max-w-[360px] rounded-2xl border-2 border-cinema-gold/80 bg-cinema-black/85 px-6 py-8 text-center shadow-[0_0_50px_rgba(0,0,0,0.9)] backdrop-blur-sm"
      >
        {/* Corner bulbs */}
        <div aria-hidden="true" className="mb-4 flex items-center justify-center gap-2">
          {Array.from({ length: 9 }).map((_, idx) => (
            <span
              key={idx}
              className={`h-2 w-2 rounded-full bg-cinema-gold ${
                idx % 2 === 0 ? "bulb-even" : "bulb-odd"
              }`}
            />
          ))}
        </div>

        <p className="font-poppins text-xs uppercase tracking-[0.28em] text-cinema-gold">
          {SITE_CONFIG.splash.presentLine}
        </p>
        <h1 className="mt-2 font-bebas text-4xl tracking-wider text-cinema-cream sm:text-5xl">
          {SITE_CONFIG.couple.displayNames}
        </h1>
        <p className="mt-1 font-playfair text-base italic text-cinema-pink">
          {SITE_CONFIG.splash.headline}
        </p>
        <p className="mt-2 font-poppins text-xs tracking-wide text-cinema-cream/75">
          {SITE_CONFIG.splash.subline}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-cinema-gold bg-gradient-to-r from-cinema-crimson via-cinema-pink to-cinema-crimson px-6 py-3 font-bebas text-xl tracking-[0.14em] text-cinema-cream shadow-[0_0_24px_rgba(255,200,61,0.45)] transition-transform active:scale-95"
        >
          {SITE_CONFIG.splash.buttonLabel}
        </button>

        <div aria-hidden="true" className="mt-5 flex items-center justify-center gap-2">
          {Array.from({ length: 9 }).map((_, idx) => (
            <span
              key={idx}
              className={`h-2 w-2 rounded-full bg-cinema-gold ${
                idx % 2 === 0 ? "bulb-odd" : "bulb-even"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
