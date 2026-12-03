"use client";

import React, { useState } from "react";
import Image from "next/image";
import { STORYBOOK_COUPLE } from "../data/storybookData";
import { GaneshaLineIcon } from "./StorybookSvg";

interface Props {
  onOpened: () => void;
}

/**
 * Authentic Marathi "Antarpat" Silk Curtain Reveal:
 * Twin crimson-and-gold silk curtains part sideways when tapped,
 * unveiling the wedding celebration with falling petals & chimes.
 */
export default function EnvelopeOpener({ onOpened }: Props) {
  const [phase, setPhase] = useState<"closed" | "parting" | "gone">("closed");

  function handlePartCurtains() {
    if (phase !== "closed") return;
    setPhase("parting");
    setTimeout(() => {
      setPhase("gone");
      onOpened();
    }, 1150);
  }

  return (
    <div
      className={`antarpat-overlay ${phase === "parting" ? "parting" : ""} ${
        phase === "gone" ? "parting gone" : ""
      }`}
      aria-label="Antarpat wedding invitation reveal"
      aria-hidden={phase === "gone"}
    >
      {/* Subtle painted marigold backdrop peeking behind parted curtains */}
      <div className="absolute inset-0 bg-[#F6E5CC]">
        <Image
          src="/invite/swanandi-aarav-wedding/images/01-envelope-scene.jpg"
          alt="Marigold and jasmine wedding floral artwork"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
      </div>

      {/* Twin Crimson & Zari Gold Silk Curtains */}
      <div className="curtain-panel curtain-left" />
      <div className="curtain-panel curtain-right" />

      {/* Center Medallion & Antarpat Invitation Prompt */}
      <div className="antarpat-center w-full max-w-md px-6 text-center">
        <div className="relative inline-flex flex-col items-center">
          <button
            type="button"
            onClick={handlePartCurtains}
            aria-label="Part the Antarpat silk curtains to enter"
            className="halo-ring relative w-52 h-52 sm:w-64 sm:h-64 rounded-full flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #FFF9EE 0%, #FDE8C8 65%, #F6D5A1 100%)",
              boxShadow:
                "0 24px 60px rgba(44, 16, 11, 0.55), inset 0 0 0 2px #D97706, inset 0 0 0 9px #FFF9EE, inset 0 0 0 11px rgba(196, 146, 56, 0.45)",
            }}
          >
            <GaneshaLineIcon className="w-9 h-9 text-[#B45309] mb-1.5" />
            <p className="font-devanagari text-xs sm:text-sm font-bold text-[#9F1239]">
              ॥ शुभ मंगल सावधान ॥
            </p>
            <p className="font-editorial italic font-bold text-3xl sm:text-4xl text-[#3E190E] leading-tight mt-1">
              {STORYBOOK_COUPLE.groom}
              <span className="text-[#D97706] text-xl px-1.5">&amp;</span>
              {STORYBOOK_COUPLE.bride}
            </p>
            <p className="font-display text-[10px] uppercase tracking-[0.26em] text-[#6E4131] mt-2">
              {STORYBOOK_COUPLE.dateShort} · {STORYBOOK_COUPLE.city}
            </p>
          </button>

          <button
            type="button"
            onClick={handlePartCurtains}
            className="mt-7 rounded-full bg-gradient-to-r from-[#FACC15] via-[#F59E0B] to-[#EA580C] px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-[#2C100B] shadow-[0_12px_30px_rgba(245,158,11,0.45)] hover:scale-[1.04] transition-transform cursor-pointer"
          >
            Tap to Part the Antarpat
          </button>
        </div>
      </div>
    </div>
  );
}
