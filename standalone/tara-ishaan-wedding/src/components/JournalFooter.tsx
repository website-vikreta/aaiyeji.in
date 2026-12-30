"use client";

import { ArrowUp, BookOpen } from "lucide-react";
import { journalData } from "@/data/wedding";
import { EditorialReveal } from "./EditorialReveal";

export function JournalFooter({ onOpenCover }: { onOpenCover: () => void }) {
  return (
    <footer className="relative overflow-hidden bg-forest py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-5xl px-6 text-center">
        {/* Folk-art peacock & lotus bouquet closing composition */}
        <div className="relative mx-auto mb-8 flex items-end justify-center gap-4">
          <img
            src={journalData.assets.cutouts.birdBlue}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="cutout-shadow hidden w-20 -translate-y-10 animate-glide-bird sm:block"
          />
          <img
            src={journalData.assets.cutouts.peacockFan}
            alt="Illustrated peacock fanning cobalt and gold feathers"
            loading="lazy"
            className="cutout-shadow w-52 origin-bottom animate-fan-breath sm:w-64"
          />
          <img
            src={journalData.assets.cutouts.lotusVase}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="cutout-shadow hidden w-24 sm:block"
          />
        </div>

        <p className="font-script text-2xl text-butter sm:text-3xl">
          {journalData.closing.note}
        </p>

        <EditorialReveal>
          <h2 className="mt-3 font-serif text-5xl font-semibold tracking-tight text-cream sm:text-6xl md:text-7xl">
            {journalData.closing.thankYou}
          </h2>
        </EditorialReveal>

        <p className="mt-4 font-sans text-xs font-bold uppercase tracking-[0.28em] text-butter">
          {journalData.couple.bride} &amp; {journalData.couple.groom} · {journalData.dates.range}
        </p>
        <p className="mt-2 font-script text-2xl text-cream/85">
          {journalData.closing.hashtag}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-cream/90">
          <a href="#opener" className="mag-link inline-flex items-center gap-1.5 hover:text-butter">
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </a>
          <a href="#celebrations" className="mag-link hover:text-butter">
            Events
          </a>
          <a href="#rsvp" className="mag-link hover:text-butter">
            Postcard RSVP
          </a>
          <button
            type="button"
            onClick={onOpenCover}
            className="mag-link inline-flex items-center gap-1.5 hover:text-butter"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Replay Cover</span>
          </button>
        </div>

        <p className="mt-12 font-sans text-[10px] uppercase tracking-[0.26em] text-cream/65">
          Published by {journalData.brand} · The Modern Indian Art Journal
        </p>
      </div>
      <p className="relative z-10 mt-8 px-4 text-center text-xs normal-case tracking-wide opacity-80">Made with love by{" "}<a href="https://aaiyeji.in" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Aaiyeji.in</a></p>
    </footer>
  );
}
