"use client";

import { useEffect, useState } from "react";
import { weddingData } from "@/data/wedding";
import { CinemaTitleReveal } from "./CinemaTitleReveal";

function getCountdown() {
  const diff = Math.max(0, new Date(weddingData.dates.weddingIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
  };
}

export function CinemaInvitation() {
  const [countdown, setCountdown] = useState<{ days: number; hours: number; minutes: number } | null>(null);

  useEffect(() => {
    setCountdown(getCountdown());
    const id = setInterval(() => setCountdown(getCountdown()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-navy py-28 sm:py-36"
    >
      {/* Subtle deep royal blue halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy-royal/45 blur-[120px]"
      />

      <div className="relative mx-auto max-w-5xl px-6 sm:px-10">
        <div className="relative overflow-hidden border border-champagne/30 bg-gradient-to-b from-[#0C162A]/95 via-navy/95 to-[#0A1324]/95 px-7 py-20 text-center sm:px-16 sm:py-28">
          {/* Carved antique gold corner filigree */}
          <img
            src={weddingData.assets.ornaments.cornerFiligree}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute left-0 top-0 w-24 -scale-x-100 opacity-75 sm:w-36 md:w-44"
          />
          <img
            src={weddingData.assets.ornaments.cornerFiligree}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute right-0 top-0 w-24 opacity-75 sm:w-36 md:w-44"
          />
          <img
            src={weddingData.assets.ornaments.cornerFiligree}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute bottom-0 left-0 w-24 -scale-x-100 -scale-y-100 opacity-55 sm:w-32 md:w-40"
          />
          <img
            src={weddingData.assets.ornaments.cornerFiligree}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute bottom-0 right-0 w-24 -scale-y-100 opacity-55 sm:w-32 md:w-40"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.4em] text-champagne sm:text-[11px]">
              {weddingData.invitation.preTitle}
            </p>

            <img
              src={weddingData.assets.ornaments.dividerTop}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="mx-auto my-7 w-52 opacity-90 sm:w-64"
            />

            <CinemaTitleReveal>
              <p className="font-serif text-lg italic tracking-wide text-ivory-muted sm:text-xl">
                Together with their families, request the honour of your presence at the wedding of
              </p>
            </CinemaTitleReveal>

            <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-6">
              <div>
                <h2 className="cinema-title-gold font-display text-4xl tracking-[0.14em] uppercase sm:text-5xl md:text-6xl">
                  {weddingData.couple.bride}
                </h2>
                <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.28em] text-ivory-muted">
                  {weddingData.couple.brideFull}
                </p>
                <p className="mt-2 font-serif text-sm italic text-ivory-dim">
                  {weddingData.couple.brideParents}
                </p>
              </div>

              <span className="font-serif text-4xl italic text-champagne/80">&amp;</span>

              <div>
                <h2 className="cinema-title-gold font-display text-4xl tracking-[0.14em] uppercase sm:text-5xl md:text-6xl">
                  {weddingData.couple.groom}
                </h2>
                <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.28em] text-ivory-muted">
                  {weddingData.couple.groomFull}
                </p>
                <p className="mt-2 font-serif text-sm italic text-ivory-dim">
                  {weddingData.couple.groomParents}
                </p>
              </div>
            </div>

            <div className="champagne-rule mx-auto my-12 max-w-sm" />

            <CinemaTitleReveal delay={0.08}>
              <p className="font-serif text-xl leading-[1.8] text-ivory/90 sm:text-2xl">
                {weddingData.invitation.message}
              </p>
            </CinemaTitleReveal>

            <p className="mt-10 font-display text-xs uppercase tracking-[0.28em] text-champagne sm:text-[13px]">
              {weddingData.dates.weddingDateDisplay}
            </p>
            <p className="mt-2 font-serif text-lg italic text-ivory-muted">
              {weddingData.venue.name} · {weddingData.dates.city}
            </p>

            {countdown && (
              <div className="mt-10 inline-flex items-center gap-6 border-y border-champagne/30 px-8 py-4 sm:gap-10">
                {[
                  { v: countdown.days, l: "Days" },
                  { v: countdown.hours, l: "Hours" },
                  { v: countdown.minutes, l: "Minutes" },
                ].map((c, idx) => (
                  <div key={c.l} className="flex items-center gap-6 sm:gap-10">
                    {idx > 0 && <span className="h-6 w-px bg-champagne/25" aria-hidden="true" />}
                    <div className="text-center">
                      <div className="font-display text-2xl tracking-[0.12em] text-champagne-bright sm:text-3xl">
                        {String(c.v).padStart(2, "0")}
                      </div>
                      <div className="mt-1 font-sans text-[9px] uppercase tracking-[0.3em] text-ivory-dim">
                        {c.l}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <img
              src={weddingData.assets.ornaments.dividerLotus}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="mx-auto mt-10 w-56 opacity-90 sm:w-72"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
