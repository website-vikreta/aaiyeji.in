import React from 'react';
import { weddingData } from '../data/weddingData';

export default function FinalFarewell() {
  return (
    <footer
      id="farewell"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-ivory border-t border-gold/40 overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain pointer-events-none" />

      {/* Botanical Lotus Corners */}
      <img
        src="/assets/royal-lotus-botanical.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-6 -left-8 w-52 sm:w-72 opacity-75 mix-blend-multiply"
      />
      <img
        src="/assets/royal-lotus-botanical.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-6 -right-8 w-52 sm:w-72 opacity-75 mix-blend-multiply -scale-x-100"
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Ornate Mughal Arch Farewell Frame */}
        <div className="px-6 sm:px-12 pt-14 pb-12 border border-gold/60 bg-ivory/90 text-center mughal-arch-mask shadow-[0_20px_50px_rgba(59,16,28,0.1)]">
          {/* Jasmine & Lotus Illustration Centerpiece */}
          <div className="w-28 sm:w-36 mx-auto mb-5">
            <img
              src="/assets/royal-lotus-botanical.webp"
              alt="Hand-illustrated pink lotus and jasmine botanical motif"
              className="w-full h-auto mix-blend-multiply"
            />
          </div>

          <p className="font-display italic text-2xl sm:text-4xl text-wine leading-snug">
            “{weddingData.couple.farewellQuote}”
          </p>

          <div className="my-6 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gold/60" />
            <span className="w-2 h-2 rotate-45 bg-burgundy" />
            <span className="h-px w-12 bg-gold/60" />
          </div>

          <p className="font-script text-4xl sm:text-5xl text-burgundy">
            {weddingData.couple.farewellSignoff}
          </p>

          <p className="mt-6 font-editorial text-[10px] tracking-[0.26em] uppercase text-olive">
            {weddingData.couple.dateRange} • {weddingData.venue.name}, Jaipur
          </p>
        </div>
      </div>
    </footer>
  );
}
