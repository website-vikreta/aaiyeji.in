"use client";

import { RotateCcw } from "lucide-react";
import { railwayData } from "@/data/railway";

export function FinalJourney({ onReplay }: { onReplay: () => void }) {
  return (
    <footer className="relative flex min-h-[78svh] items-center justify-center overflow-hidden bg-rail-forest px-6 py-28 text-center text-cream">
      <img
        src={railwayData.assets.steamTrain}
        alt="Vintage train journeying into the golden sunset"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,46,38,0.82)_0%,rgba(20,46,38,0.5)_50%,rgba(14,32,26,0.95)_100%)]"
      />

      {/* Subtle railway whistle steam-puff visual moment (no autoplay audio!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/2 left-1/2 flex -translate-x-1/2 gap-3"
      >
        <span className="h-10 w-10 rounded-full bg-cream/25 blur-xl animate-steam-rise" />
        <span className="h-12 w-12 rounded-full bg-aged/20 blur-xl animate-steam-rise [animation-delay:1.4s]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="font-sign text-xs font-semibold uppercase tracking-[0.38em] text-brass-bright">
          The Journey Continues
        </p>

        <h2 className="mt-5 font-serif text-3xl font-bold leading-snug text-cream sm:text-5xl">
          Every Journey Has a Destination.
        </h2>
        <p className="mt-3 font-serif text-2xl italic text-brass-bright sm:text-4xl">
          Ours Is Forever.
        </p>

        <div className="mx-auto my-8 h-px w-28 bg-brass/70" />

        <p className="font-serif text-3xl font-bold tracking-wide text-cream sm:text-5xl">
          {railwayData.couple.groom} &amp; {railwayData.couple.bride}
        </p>
        <p className="mt-3 font-sign text-xs uppercase tracking-[0.32em] text-aged">
          {railwayData.dates.weddingDate} · {railwayData.dates.destination}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-brass/55 px-6 py-2.5 font-sign text-xs uppercase tracking-[0.24em] text-brass-bright transition hover:bg-brass hover:text-rail-forest"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Departure Board</span>
          </button>
        </div>

        <p className="mt-12 font-sign text-[10px] uppercase tracking-[0.32em] text-aged/75">
          {railwayData.trainNumber} · {railwayData.trainName} · Aaiyeji
        </p>
      </div>
      <p className="absolute inset-x-0 bottom-4 z-20 px-4 text-center text-xs tracking-wide opacity-80">Made with love by{" "}<a href="https://aaiyeji.in" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Aaiyeji.in</a></p>
    </footer>
  );
}
