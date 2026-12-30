"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { premiereData } from "@/data/wedding";
import { CreditReveal } from "./CreditReveal";

function getCountdown() {
  const diff = Math.max(0, new Date(premiereData.dates.weddingIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
  };
}

export function TitlePoster() {
  const [cd, setCd] = useState<{ days: number; hours: number; mins: number } | null>(null);

  useEffect(() => {
    setCd(getCountdown());
    const id = setInterval(() => setCd(getCountdown()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="title-sequence"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-cinema pb-16 pt-24 sm:pb-24 sm:pt-28"
    >
      {/* Subtle ambient golden light texture backdrop */}
      <img
        src={premiereData.assets.goldenLight}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-screen"
      />

      {/* Gentle sweeping spotlights (transform-only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[8%] h-[130%] w-64 origin-top bg-gradient-to-b from-champagne/25 via-gold/10 to-transparent animate-spot-left"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[8%] h-[130%] w-64 origin-top bg-gradient-to-b from-champagne/20 via-gold/8 to-transparent animate-spot-right"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-12">
        {/* Movie Poster Portrait */}
        <div className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
          <div className="relative overflow-hidden border border-gold/40 bg-burgundy-dark p-2.5 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.92)] sm:p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={premiereData.assets.couplePortrait}
                alt="Cinematic portrait of Aarav and Meera in royal wedding attire beneath velvet curtains"
                className="h-full w-full object-cover object-[56%_22%]"
                fetchPriority="high"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-cinema/85 via-transparent to-cinema/25"
              />
              <span className="absolute left-4 top-4 font-condensed text-[10px] uppercase tracking-[0.34em] text-champagne/90">
                70mm Premiere Print
              </span>
              <span className="absolute bottom-4 right-4 font-condensed text-[10px] uppercase tracking-[0.3em] text-gold/90">
                Jaipur · 2027
              </span>
            </div>
          </div>
        </div>

        {/* Title Sequence Credits */}
        <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <p className="font-condensed text-xs uppercase tracking-[0.42em] text-gold">
            The Wedding Of
          </p>

          <CreditReveal>
            <h2 className="marquee-gold-text mt-4 font-serif text-[clamp(2.75rem,13.5vw,3.75rem)] font-semibold leading-[0.94] tracking-tight sm:text-7xl xl:text-[88px]">
              {premiereData.couple.groom}
              <span className="mx-3 font-normal italic text-champagne/80">&amp;</span>
              <br className="hidden lg:block" />
              {premiereData.couple.bride}
            </h2>
          </CreditReveal>

          <div className="gold-rule my-7 w-48 lg:mx-0 lg:bg-gradient-to-r lg:from-gold/80 lg:to-transparent" />

          <p className="font-condensed text-sm uppercase tracking-[0.32em] text-champagne sm:text-base">
            Coming Together On {premiereData.dates.weddingDate}
          </p>
          <p className="mt-2 font-serif text-lg italic text-ivory/75">
            {premiereData.venue.name} · {premiereData.dates.city}
          </p>

          {/* Compact family billing block */}
          <div className="mt-7 grid w-full max-w-md grid-cols-1 gap-4 border-y border-gold/25 py-5 text-xs text-champagne/80 sm:grid-cols-2">
            <div>
              <p className="font-condensed text-[10px] uppercase tracking-[0.26em] text-gold">
                {premiereData.couple.groomFull}
              </p>
              <p className="mt-1 font-sans text-[11px] text-ivory/65">
                {premiereData.couple.groomParents}
              </p>
            </div>
            <div>
              <p className="font-condensed text-[10px] uppercase tracking-[0.26em] text-gold">
                {premiereData.couple.brideFull}
              </p>
              <p className="mt-1 font-sans text-[11px] text-ivory/65">
                {premiereData.couple.brideParents}
              </p>
            </div>
          </div>

          {cd && (
            <div className="mt-7 inline-flex items-center gap-6 font-condensed">
              {[
                { v: cd.days, l: "Days" },
                { v: cd.hours, l: "Hours" },
                { v: cd.mins, l: "Mins" },
              ].map((x, i) => (
                <div key={x.l} className="flex items-center gap-6">
                  {i > 0 && <span className="h-6 w-px bg-gold/30" aria-hidden="true" />}
                  <div className="text-center lg:text-left">
                    <span className="block text-2xl tracking-[0.12em] text-champagne sm:text-3xl">
                      {String(x.v).padStart(2, "0")}
                    </span>
                    <span className="block text-[9px] uppercase tracking-[0.28em] text-gold/80">
                      {x.l}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <a
            href="#story"
            className="mt-9 inline-flex items-center gap-2 font-condensed text-[11px] uppercase tracking-[0.3em] text-champagne/85 transition hover:text-gold"
          >
            <span>Roll the Reels</span>
            <ChevronDown className="h-4 w-4 text-gold" />
          </a>
        </div>
      </div>
    </section>
  );
}
