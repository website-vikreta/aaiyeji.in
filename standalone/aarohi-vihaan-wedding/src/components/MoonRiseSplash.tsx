'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import heroImg from '@/../public/images/hero.webp';
import { SITE_CONTENT } from '@/../content/site';

interface MoonRiseSplashProps {
  onOpenStart: () => void;
  onOpened: () => void;
}

export default function MoonRiseSplash({ onOpenStart, onOpened }: MoonRiseSplashProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<SVGSVGElement>(null);
  const shadowRef = useRef<SVGCircleElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onOpenStart();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.to(rootRef.current, { opacity: 0, duration: 0.4, onComplete: onOpened });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: onOpened });
      tl.to(shadowRef.current, { attr: { cx: 118 }, duration: 0.9, ease: 'power2.inOut' }, 0)
        .to(moonRef.current, { scale: 1.25, filter: 'drop-shadow(0 0 28px rgba(244,241,232,0.85))', duration: 0.9 }, 0)
        .to(contentRef.current, { opacity: 0, y: -12, duration: 0.45 }, 0.35)
        .to(rootRef.current, { opacity: 0, duration: 0.5 }, 0.75);
    }, rootRef);

    return () => ctx.revert();
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Midnight wedding invitation entrance"
      className="fixed inset-0 z-50 h-[100svh] w-full flex flex-col items-center justify-center bg-gradient-to-b from-[#070D26] via-[#0B1437] to-[#1B2A6B] overflow-hidden"
    >
      {/* Faded Haveli at Bottom Half */}
      <div className="absolute inset-x-0 bottom-0 h-[55svh] pointer-events-none">
        <Image
          src={heroImg}
          alt="Jaipur Haveli under the moon"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1437] via-[#0B1437]/40 to-[#0B1437]/85" />
      </div>

      <div ref={contentRef} className="relative z-10 max-w-[400px] px-6 text-center flex flex-col items-center">
        {/* Crescent Moon growing to Full Moon on tap */}
        <svg
          ref={moonRef}
          viewBox="0 0 100 100"
          className="w-24 h-24 mb-5 drop-shadow-[0_0_20px_rgba(227,201,139,0.45)]"
          aria-hidden="true"
        >
          <defs>
            <mask id="splash-moon-mask">
              <rect width="100" height="100" fill="white" />
              <circle ref={shadowRef} cx="62" cy="44" r="34" fill="black" />
            </mask>
          </defs>
          <circle cx="50" cy="50" r="36" fill="#F4F1E8" mask="url(#splash-moon-mask)" />
        </svg>

        <p className="font-hi text-lg text-[#E3C98B] tracking-wide">
          {SITE_CONTENT.copy.openingHindi}
        </p>
        <h1 className="mt-2 font-en text-[clamp(2.2rem,9vw,3.1rem)] text-[#F4F1E8] font-semibold leading-tight">
          {SITE_CONTENT.couple.namesCombined}
        </h1>
        <p className="mt-2 text-xs tracking-[0.24em] uppercase text-[#C9D1E6]">
          {SITE_CONTENT.couple.weddingDate} · {SITE_CONTENT.couple.city}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-8 min-h-[48px] px-7 py-3 bg-[#E3C98B] text-[#0B1437] hover:bg-[#F4F1E8] font-sans font-semibold text-base tracking-wide border border-[#F4F1E8]/60 shadow-[0_0_28px_rgba(227,201,139,0.45)] transition-colors"
        >
          {SITE_CONTENT.copy.splashButton}
        </button>
      </div>
    </div>
  );
}
