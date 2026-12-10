"use client";

import React, { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { UTSAV_DATA } from "@/data/utsavData";

export function RoyalGateOverlay({
  onEnter,
}: {
  onEnter: (withMusic?: boolean) => void;
}) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    document.body.classList.add("locked");
    return () => document.body.classList.remove("locked");
  }, []);

  const handleOpen = (withMusic = true) => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      document.body.classList.remove("locked");
      onEnter(withMusic);
    }, 750);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Opening Royal Udaipur Wedding Invitation"
      className={`fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#064245] via-[#0B6E6E] to-[#1B2347] px-5 py-8 text-[#FFF7EC] transition-opacity duration-700 ${
        opening ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <button
        type="button"
        onClick={() => handleOpen(false)}
        className="font-sans-body absolute right-5 top-5 z-20 min-h-[44px] rounded-full border border-[#EE9B00]/45 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFF7EC]/85 transition-colors hover:border-[#EE9B00] hover:text-[#EE9B00]"
      >
        {UTSAV_DATA.opening.skipLabel}
      </button>

      {/* Sunlit Royal Card Frame */}
      <div
        className={`relative w-full max-w-md rounded-3xl border border-[#EE9B00]/45 bg-[#FFF7EC] p-7 text-center text-[#1B2347] shadow-[0_30px_80px_rgba(6,24,28,0.65)] transition-all duration-700 sm:p-9 ${
          opening ? "-translate-y-4 scale-105 opacity-0" : "animate-float-slow"
        }`}
      >
        <img
          src="/images/gold-lotus-crest.webp"
          alt="Gold lotus royal crest"
          className="mx-auto h-20 w-auto object-contain mix-blend-multiply"
        />

        <p className="font-devanagari mt-2 text-xs font-medium tracking-wide text-[#C2185B] sm:text-sm">
          {UTSAV_DATA.opening.invocation}
        </p>

        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#064245] sm:text-5xl">
          {UTSAV_DATA.couple.displayNames}
        </h1>

        <p className="font-sans-body mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#E04826]">
          {UTSAV_DATA.weddingDateDisplay} · {UTSAV_DATA.city}
        </p>

        <div className="my-5 flex justify-center">
          <img
            src="/images/royal-elephant.webp"
            alt="Ceremonial painted Udaipur elephant"
            className="h-32 w-auto object-contain mix-blend-multiply"
          />
        </div>

        <button
          type="button"
          onClick={() => handleOpen(true)}
          className="font-sans-body inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#E04826] via-[#C2185B] to-[#0B6E6E] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-[#FFF7EC] shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Sparkles className="h-4 w-4 text-[#EE9B00]" />
          <span>{UTSAV_DATA.opening.ctaLabel}</span>
        </button>

        <p className="font-sans-body mt-3 text-xs text-[#1B2347]/70">
          {UTSAV_DATA.opening.hint}
        </p>
      </div>
    </div>
  );
}
