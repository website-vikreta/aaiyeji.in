"use client";

import React, { useEffect, useState } from "react";
import { WEDDING_DATA } from "@/data/weddingData";
import { EnvelopeIllustration } from "@/components/RomanticArtworks";

export function EnvelopeGate({
  onEnter,
}: {
  onEnter: (withMusic?: boolean) => void;
}) {
  const [unsealing, setUnsealing] = useState(false);

  useEffect(() => {
    document.body.classList.add("locked");
    return () => document.body.classList.remove("locked");
  }, []);

  const handleOpen = (withMusic = true) => {
    if (unsealing) return;
    setUnsealing(true);
    window.setTimeout(() => {
      document.body.classList.remove("locked");
      onEnter(withMusic);
    }, 820);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Opening Wedding Invitation"
      className={`fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#24162D] via-[#102D25] to-[#091C17] px-5 py-8 text-[#F1E8D9] transition-opacity duration-700 ${
        unsealing ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <button
        type="button"
        onClick={() => handleOpen(false)}
        className="absolute right-5 top-5 z-20 min-h-[44px] rounded-full border border-[#C5A36A]/35 px-4 py-2 font-sans-editorial text-xs uppercase tracking-[0.2em] text-[#F1E8D9]/80 transition-colors hover:border-[#C5A36A] hover:text-[#C5A36A]"
      >
        {WEDDING_DATA.opening.skipLabel}
      </button>

      <p className="font-devanagari mb-2 text-center text-sm tracking-wide text-[#C5A36A] sm:text-base">
        {WEDDING_DATA.opening.sanskritLine}
      </p>

      <h1 className="font-serif-display mb-6 text-center text-3xl font-medium tracking-wide text-[#F1E8D9] sm:text-4xl">
        {WEDDING_DATA.couple.displayNames}
      </h1>

      <div
        onClick={() => handleOpen(true)}
        className={`relative w-full max-w-md cursor-pointer transition-all duration-700 ${
          unsealing
            ? "-translate-y-4 scale-105 opacity-0"
            : "animate-float-gentle"
        }`}
      >
        <EnvelopeIllustration className="h-auto w-full select-none" />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleOpen(true);
          }}
          aria-label="Break wax seal and open invitation"
          className="wax-seal absolute left-1/2 top-[58%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C5A36A]/75 text-[#F1E8D9] transition-transform duration-300 hover:scale-105 active:scale-95 sm:h-20 sm:w-20"
        >
          <span className="font-serif-display text-xs uppercase tracking-[0.2em] text-[#E2C58F]">
            Open
          </span>
        </button>
      </div>

      <p className="font-sans-editorial mt-6 text-center text-xs uppercase tracking-[0.22em] text-[#F1E8D9]/75">
        {WEDDING_DATA.opening.subtitle}
      </p>
    </div>
  );
}
