"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { WEDDING_DATA } from "@/data/weddingData";
import {
  HeroCoupleArchArtwork,
  HeroGardenBackdrop,
  MograVineCorner,
} from "@/components/RomanticArtworks";

function getRemainingTime(targetDate: string) {
  const target = new Date(`${targetDate}T11:00:00+05:30`).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownTimer() {
  const [time, setTime] = useState({
    days: 72,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const tick = () => setTime(getRemainingTime(WEDDING_DATA.weddingDate));
    const init = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(init);
      window.clearInterval(id);
    };
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Mins", value: time.minutes },
    { label: "Secs", value: time.seconds },
  ];

  return (
    <div className="mt-6 flex items-center justify-center gap-5 sm:gap-8 lg:justify-start">
      {units.map((u) => (
        <div key={u.label} className="text-center">
          <div className="font-serif-display text-2xl font-semibold text-[#C5A36A] sm:text-3xl">
            {String(u.value).padStart(2, "0")}
          </div>
          <div className="font-sans-editorial text-[10px] uppercase tracking-[0.2em] text-[#F1E8D9]/70">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#102D25] pb-16 pt-24"
    >
      {/* Atmospheric Twilight Garden Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <HeroGardenBackdrop className="h-full w-full opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#102D25]/65 via-[#102D25]/35 to-[#102D25]" />
      </div>

      {/* Mirrored Corner Mogra Jasmine Vines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 z-10 flex justify-between opacity-85"
      >
        <MograVineCorner className="w-40 -translate-x-6 sm:w-64" />
        <MograVineCorner className="w-40 translate-x-6 -scale-x-100 sm:w-64" />
      </div>

      {/* Main Editorial 12-Col Split */}
      <div className="relative z-20 mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="text-center lg:col-span-6 lg:text-left">
          <p className="font-devanagari text-base text-[#C5A36A] sm:text-lg">
            {WEDDING_DATA.couple.marathiBlessing}
          </p>

          <p className="font-sans-editorial mt-2 text-xs uppercase tracking-[0.28em] text-[#F1E8D9]/80">
            {WEDDING_DATA.hero.overline}
          </p>

          <h1
            className="font-serif-display mt-4 font-medium leading-[0.96] tracking-tight text-[#F1E8D9]"
            style={{ fontSize: "clamp(2.9rem, 7vw, 5.2rem)" }}
          >
            <span className="block">{WEDDING_DATA.couple.bride}</span>
            <span className="font-serif-display my-1 block text-2xl italic text-[#C5A36A] sm:text-3xl">
              &amp;
            </span>
            <span className="block">{WEDDING_DATA.couple.groom}</span>
          </h1>

          <p className="font-sans-editorial mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#F1E8D9]/85 sm:text-base lg:mx-0">
            {WEDDING_DATA.hero.invitationLine}
          </p>

          <div className="mt-6 inline-flex flex-col items-center border-y border-[#C5A36A]/40 px-6 py-3 lg:items-start lg:px-0">
            <span className="font-serif-display text-xl tracking-wide text-[#C5A36A] sm:text-2xl">
              {WEDDING_DATA.weddingDateDisplay} · {WEDDING_DATA.city}
            </span>
            <span className="font-devanagari mt-0.5 text-xs text-[#C9A3A7]">
              {WEDDING_DATA.couple.marathiSubtitle}
            </span>
          </div>

          <CountdownTimer />
        </div>

        {/* Carved Peshwa Peacock Arch + Couple Artwork */}
        <div className="relative mx-auto flex w-full max-w-[330px] items-center justify-center sm:max-w-[390px] lg:col-span-6">
          <HeroCoupleArchArtwork className="h-auto w-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)]" />
        </div>
      </div>

      {/* Scroll Hint */}
      <a
        href="#story"
        aria-label="Scroll to Our Story"
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-[#C5A36A]/85 transition-colors hover:text-[#C5A36A]"
      >
        <span className="font-sans-editorial text-[10px] uppercase tracking-[0.24em]">
          {WEDDING_DATA.hero.scrollHint}
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
