"use client";

import { RotateCcw } from "lucide-react";
import { premiereData } from "@/data/wedding";
import { CreditReveal } from "./CreditReveal";

export function FinalScene({ onReplay }: { onReplay: () => void }) {
  return (
    <footer className="relative flex min-h-[82svh] flex-col items-center justify-center overflow-hidden border-t border-gold/20 bg-cinema px-6 py-28 text-center">
      <img
        src={premiereData.assets.theatreStage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,16,28,0.45)_0%,rgba(19,13,16,0.96)_76%)]"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="font-condensed text-xs uppercase tracking-[0.42em] text-gold">
          And They Lived Happily Ever After.
        </p>

        <CreditReveal>
          <p className="mt-6 font-serif text-5xl font-light italic text-champagne sm:text-7xl">
            The End?
          </p>
        </CreditReveal>

        <CreditReveal delay={0.18}>
          <p className="marquee-gold-text mt-4 font-condensed text-2xl font-medium uppercase tracking-[0.28em] sm:text-4xl">
            No. Just The Beginning.
          </p>
        </CreditReveal>

        <div className="gold-rule mx-auto my-10 max-w-xs" />

        <h2 className="font-serif text-4xl font-semibold tracking-wide text-ivory sm:text-6xl">
          {premiereData.couple.groom} &amp; {premiereData.couple.bride}
        </h2>
        <p className="mt-3 font-condensed text-xs uppercase tracking-[0.34em] text-gold">
          {premiereData.dates.weddingDate} · {premiereData.dates.city}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-6 py-2.5 font-condensed text-[11px] uppercase tracking-[0.28em] text-champagne transition hover:border-gold hover:bg-velvet hover:text-ivory"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Premiere</span>
          </button>
        </div>

        <p className="mt-14 font-condensed text-[10px] uppercase tracking-[0.36em] text-gold/60">
          {premiereData.studio} · Fin.
        </p>
      </div>
      <p className="absolute inset-x-0 bottom-4 z-20 px-4 text-center text-xs tracking-wide opacity-80">Made with love by{" "}<a href="https://aaiyeji.in" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Aaiyeji.in</a></p>
    </footer>
  );
}
