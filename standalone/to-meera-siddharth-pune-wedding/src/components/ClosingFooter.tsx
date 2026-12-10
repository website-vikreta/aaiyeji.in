import React from "react";
import { WEDDING_DATA } from "@/data/weddingData";
import {
  HeroCoupleArchArtwork,
  MograVineCorner,
  MoonlitGardenArtwork,
  PeacockCrestFlourish,
} from "@/components/RomanticArtworks";

export function ClosingFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#24162D] pb-16 pt-20 text-[#F1E8D9]">
      {/* Softly faded moonlit garden backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <MoonlitGardenArtwork className="h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F19] via-[#24162D]/75 to-[#102D25]" />
      </div>

      {/* Mirrored Corner Mogra Vines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-between opacity-65"
      >
        <MograVineCorner className="w-36 sm:w-56" />
        <MograVineCorner className="w-36 -scale-x-100 sm:w-56" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <PeacockCrestFlourish className="mx-auto mb-6 h-20 w-auto opacity-95 sm:h-24" />

        <p className="font-sans-editorial text-xs font-semibold uppercase tracking-[0.28em] text-[#C5A36A]">
          {WEDDING_DATA.closing.overline}
        </p>

        <h2
          className="font-serif-display mt-3 font-medium text-[#F1E8D9]"
          style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
        >
          {WEDDING_DATA.closing.thankYouTitle}
        </h2>

        <p className="font-sans-editorial mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#F1E8D9]/85 sm:text-base">
          {WEDDING_DATA.closing.thankYouBody}
        </p>

        <div className="mx-auto my-8 max-w-[200px]">
          <HeroCoupleArchArtwork className="h-auto w-full drop-shadow-2xl" />
        </div>

        <p className="font-serif-display text-2xl italic text-[#C5A36A] sm:text-3xl">
          {WEDDING_DATA.closing.finalInviteLine}
        </p>

        <p className="font-serif-display mt-3 text-3xl font-medium tracking-wide text-[#F1E8D9] sm:text-4xl">
          {WEDDING_DATA.couple.displayNames}
        </p>

        <p className="font-sans-editorial mt-1 text-xs uppercase tracking-[0.24em] text-[#C5A36A]/90">
          {WEDDING_DATA.weddingDateDisplay} · {WEDDING_DATA.city}
        </p>

        <div className="mx-auto mt-10 h-px w-28 bg-[#C5A36A]/45" />

        <p className="font-sans-editorial mt-5 text-xs tracking-wider text-[#F1E8D9]/70">
          {WEDDING_DATA.closing.signature}
        </p>
      </div>
    </footer>
  );
}
