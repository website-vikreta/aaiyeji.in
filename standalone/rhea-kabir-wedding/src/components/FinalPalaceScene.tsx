"use client";

import { ArrowUp, RotateCcw } from "lucide-react";
import { weddingData } from "@/data/wedding";
import { CinemaTitleReveal } from "./CinemaTitleReveal";

export function FinalPalaceScene({ onReplay }: { onReplay?: () => void }) {
  return (
    <footer className="relative flex min-h-[78svh] w-full items-center justify-center overflow-hidden bg-navy-deep py-28">
      <img
        src={weddingData.assets.heroPalace}
        alt="Illuminated royal palace reflected against midnight sky"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-deep/55 to-[#04070F]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/14 blur-[95px] animate-lantern-glow"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <img
          src={weddingData.assets.ornaments.starCenter}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="mx-auto mb-5 w-8 animate-star-twinkle opacity-90"
        />

        <CinemaTitleReveal>
          <p className="font-serif text-xl italic leading-relaxed text-ivory/92 sm:text-2xl md:text-3xl">
            “{weddingData.invitation.closingLine}”
          </p>
        </CinemaTitleReveal>

        <img
          src={weddingData.assets.ornaments.dividerLotus}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="mx-auto my-8 w-52 opacity-90 sm:w-64"
        />

        <p className="cinema-title-gold font-display text-4xl tracking-[0.2em] uppercase sm:text-6xl">
          {weddingData.couple.bride} &amp; {weddingData.couple.groom}
        </p>

        <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.34em] text-champagne">
          {weddingData.dates.range} · {weddingData.dates.city}
        </p>
        <p className="mt-2 font-serif text-base italic text-ivory-muted">
          {weddingData.invitation.hashtag}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-7 font-sans text-[10px] uppercase tracking-[0.28em] text-ivory-muted">
          <a href="#palace-hero" className="cinema-link inline-flex items-center gap-1.5 hover:text-ivory">
            <ArrowUp className="h-3.5 w-3.5 text-champagne" />
            <span>Back to Top</span>
          </a>
          <a href="#celebrations" className="cinema-link hover:text-ivory">
            Chapters
          </a>
          <a href="#rsvp" className="cinema-link hover:text-ivory">
            RSVP
          </a>
          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              className="cinema-link inline-flex items-center gap-1.5 hover:text-ivory"
            >
              <RotateCcw className="h-3 w-3 text-champagne" />
              <span>Replay Opening</span>
            </button>
          )}
        </div>

        <p className="mt-12 font-sans text-[9px] uppercase tracking-[0.32em] text-ivory-dim">
          Directed by {weddingData.brand} · The Cinematic Indian Fairytale
        </p>
      </div>
      <p className="absolute inset-x-0 bottom-4 z-20 px-4 text-center text-xs tracking-wide opacity-80">Made with love by{" "}<a href="https://aaiyeji.in" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Aaiyeji.in</a></p>
    </footer>
  );
}
