"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { UKHANE_CARDS } from "../data/marathiWeddingData";

export default function UkhaneDeck() {
  const [index, setIndex] = useState(0);
  const current = UKHANE_CARDS[index];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % UKHANE_CARDS.length);
  };

  return (
    <div className="relative flex flex-col justify-between rounded-[36px] border border-zari-amber/55 bg-honey-ivory bg-zari-weave p-7 sm:p-9 shadow-[0_18px_48px_rgba(92,11,43,0.08)]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-mango-mist px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-rani-magenta">
            Marathi Tradition
          </span>
          <span className="font-marathi text-sm text-tangerine font-medium">
            {current.tag}
          </span>
        </div>

        <h3 className="mt-4 font-serif text-3xl font-semibold text-espresso-ink">
          Marathi Ukhane
        </h3>
        <p className="mt-1 text-xs text-tamarind-muted">
          Traditional poetic rhymes where bride &amp; groom weave each other&apos;s
          names into verse.
        </p>

        {/* Tactile Tilted Verse Card */}
        <div className="relative mt-6">
          <div className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-2 rotate-1 rounded-3xl bg-warm-apricot/75 border border-zari-amber/35" />
          <div
            key={current.id}
            className="relative -rotate-1 rounded-3xl border border-zari-amber/60 bg-mango-mist/85 p-6 shadow-sm transition"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-peacock-teal">
              {current.speaker}
            </p>
            <p className="mt-3 font-marathi text-lg sm:text-xl leading-relaxed text-rani-magenta">
              &ldquo;{current.marathi}&rdquo;
            </p>
            <p className="mt-3 border-t border-zari-amber/30 pt-3 text-xs italic leading-relaxed text-tamarind-muted">
              {current.englishMeaning}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between">
        <div className="flex gap-2">
          {UKHANE_CARDS.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Select Ukhana ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === index
                  ? "w-7 bg-rani-magenta"
                  : "w-2.5 bg-zari-amber/40 hover:bg-zari-amber"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-2 rounded-full border border-rani-magenta/35 bg-honey-ivory px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-rani-magenta transition hover:bg-rani-magenta hover:text-honey-ivory"
        >
          Next Verse
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
