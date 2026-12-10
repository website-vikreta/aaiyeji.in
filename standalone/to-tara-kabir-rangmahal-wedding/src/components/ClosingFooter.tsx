import React from "react";
import { UTSAV_DATA } from "@/data/utsavData";

export function ClosingFooter() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#064245] via-[#0B6E6E] to-[#1B2347] pb-16 pt-20 text-[#FFF7EC]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/images/lotus-lake-reflection.webp"
          alt=""
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B2347] via-[#064245]/75 to-[#064245]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="mx-auto mb-6 inline-block rounded-full bg-[#FFF7EC]/95 px-5 py-2 shadow-lg">
          <img
            src="/images/gold-lotus-crest.webp"
            alt="Gold lotus crest"
            className="h-14 w-auto object-contain"
          />
        </div>

        <p className="font-sans-body text-xs font-bold uppercase tracking-[0.28em] text-[#EE9B00]">
          {UTSAV_DATA.closing.overline}
        </p>

        <h2
          className="font-display mt-3 font-bold text-[#FFF7EC]"
          style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
        >
          {UTSAV_DATA.closing.title}
        </h2>

        <p className="font-sans-body mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#FFF7EC]/85 sm:text-base">
          {UTSAV_DATA.closing.body}
        </p>

        <div className="mx-auto my-8 max-w-[240px] overflow-hidden rounded-3xl border-2 border-[#EE9B00]/65 bg-white p-1.5 shadow-2xl">
          <img
            src="/images/couple-portrait-arch.webp"
            alt={UTSAV_DATA.couple.displayNames}
            className="h-auto w-full rounded-2xl object-cover"
          />
        </div>

        <p className="font-display text-3xl font-bold tracking-wide text-[#FFF7EC] sm:text-4xl">
          {UTSAV_DATA.couple.displayNames}
        </p>

        <p className="font-sans-body mt-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#EE9B00]">
          {UTSAV_DATA.weddingDateDisplay} · {UTSAV_DATA.city}
        </p>

        <div className="mx-auto mt-10 h-px w-28 bg-[#EE9B00]/45" />

        <p className="font-sans-body mt-5 text-xs tracking-wider text-[#FFF7EC]/75">
          {UTSAV_DATA.closing.signature}
        </p>
      </div>
    </footer>
  );
}
