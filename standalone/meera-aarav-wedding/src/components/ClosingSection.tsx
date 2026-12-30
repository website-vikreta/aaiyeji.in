"use client";

import { ArrowUp } from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import { GoldDivider } from "./GoldDivider";
import { CornerFlourish, TextMaskReveal } from "./WatercolorReveal";

export function ClosingSection({ onReplayGate }: { onReplayGate?: () => void }) {
  return (
    <footer className="relative overflow-hidden border-t border-gold/25 bg-parchment/65 pb-20 pt-24 sm:pb-24 sm:pt-32">
      <CornerFlourish
        src={weddingConfig.assets.corners.oliveTassel}
        position="bottom-left"
        className="w-28 opacity-80 sm:w-44"
      />
      <CornerFlourish
        src={weddingConfig.assets.corners.oliveTassel}
        position="bottom-right"
        flipX
        className="w-28 opacity-80 sm:w-44"
      />

      <div className="relative z-20 mx-auto max-w-3xl px-6 text-center">
        {/* Hand-painted botanical bouquet cluster */}
        <div className="relative mx-auto mb-8 flex h-40 w-64 items-center justify-center sm:h-48 sm:w-80">
          <img
            src={weddingConfig.assets.botanical.floweringBranch}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute -left-6 bottom-0 w-36 -rotate-12 opacity-90 sm:w-44"
          />
          <img
            src={weddingConfig.assets.botanical.doubleRose}
            alt="Watercolor ivory garden roses"
            loading="lazy"
            className="relative z-10 w-36 animate-float-petal [animation-duration:11s] sm:w-44"
          />
          <img
            src={weddingConfig.assets.botanical.jasmineSprig}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute -right-2 bottom-2 w-28 rotate-12 opacity-90 sm:w-36"
          />
          <img
            src={weddingConfig.assets.botanical.butterflySmall}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute right-4 top-2 w-10 animate-flutter sm:w-12"
          />
        </div>

        <TextMaskReveal>
          <p className="font-serif text-xl italic leading-relaxed text-espresso-muted sm:text-2xl">
            “{weddingConfig.invitation.closingLine}”
          </p>
        </TextMaskReveal>

        <GoldDivider variant="lotus" className="py-5" />

        <p className="font-script text-5xl text-espresso sm:text-6xl">
          {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
        </p>

        <p className="mt-3 font-display text-xs uppercase tracking-[0.28em] text-gold-deep">
          {weddingConfig.dates.displayRange} · {weddingConfig.dates.city}
        </p>

        <p className="mt-2 font-sans text-xs tracking-[0.2em] text-sage-deep">
          {weddingConfig.invitation.hashtag}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 font-sans text-[10px] uppercase tracking-[0.24em] text-espresso-muted">
          <a href="#invitation" className="ink-link inline-flex items-center gap-1.5 hover:text-espresso">
            <ArrowUp className="h-3.5 w-3.5 text-gold-deep" />
            <span>Back to Top</span>
          </a>
          <a href="#celebrations" className="ink-link hover:text-espresso">
            Celebrations
          </a>
          <a href="#rsvp" className="ink-link hover:text-espresso">
            RSVP
          </a>
          {onReplayGate && (
            <button
              type="button"
              onClick={onReplayGate}
              className="ink-link hover:text-espresso"
            >
              Replay Gate
            </button>
          )}
        </div>

        <p className="mt-10 font-sans text-[10px] tracking-[0.22em] text-espresso-soft/80 uppercase">
          Crafted by {weddingConfig.brand} · Royal Garden Collection
        </p>
      </div>
      <p className="relative z-10 mt-8 px-4 text-center text-xs normal-case tracking-wide opacity-80">Made with love by{" "}<a href="https://aaiyeji.in" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Aaiyeji.in</a></p>
    </footer>
  );
}
