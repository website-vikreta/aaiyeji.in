"use client";

import React, { useState } from "react";
import { MARATHI_INVITE } from "../data/marathiWeddingData";

export default function AntarpatCurtain({
  guestName,
  isParted,
  onPart,
}: {
  guestName: string;
  isParted: boolean;
  onPart: () => void;
}) {
  const [parting, setParting] = useState(false);

  if (isParted) return null;

  const handlePart = () => {
    if (parting) return;
    setParting(true);
    window.setTimeout(onPart, 1050);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
        parting ? "pointer-events-none" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Silk Wedding Curtains Cover"
    >
      {/* Top Antique Brass Curtain Rod & Hanging Swag Valance Pelmet */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-0 z-30 transition-all duration-700 ${
          parting ? "opacity-0 -translate-y-6" : "opacity-100 translate-y-0"
        }`}
      >
        {/* Brass Curtain Rod */}
        <div className="h-3 w-full bg-gradient-to-b from-amber-200 via-amber-500 to-amber-900 shadow-md" />
        {/* Pleated Top Scalloped Velvet Pelmets */}
        <svg
          viewBox="0 0 1200 78"
          preserveAspectRatio="none"
          className="w-full h-14 sm:h-20 block drop-shadow-[0_10px_18px_rgba(30,2,14,0.5)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="valanceSilk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5C0B2B" />
              <stop offset="65%" stopColor="#8E1A47" />
              <stop offset="100%" stopColor="#4F0822" />
            </linearGradient>
          </defs>
          {[0, 200, 400, 600, 800, 1000].map((x) => (
            <g key={x}>
              <path
                d={`M ${x} 0 H ${x + 200} V 18 Q ${x + 100} 78 ${x} 18 Z`}
                fill="url(#valanceSilk)"
              />
              <path
                d={`M ${x} 18 Q ${x + 100} 78 ${x + 200} 18`}
                fill="none"
                stroke="#F2C76B"
                strokeWidth="3.5"
                strokeDasharray="5 4"
              />
              <circle cx={x} cy="22" r="5" fill="#E3AF43" />
            </g>
          ))}
        </svg>
      </div>

      {/* Left & Right Draped Velvet Curtains with Zari Edging & Tiebacks */}
      <div
        className={`curtain-drapery-left origin-left absolute inset-y-0 left-0 w-1/2 border-r-[5px] border-zari-amber transition-all duration-1000 ease-[cubic-bezier(0.72,0,0.22,1)] ${
          parting
            ? "-translate-x-full scale-x-50 opacity-80"
            : "translate-x-0 scale-x-100"
        }`}
      >
        {/* Subtle Gold Tassel Tieback on Left Edge */}
        <div className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 flex-col items-center opacity-90">
          <div className="h-24 w-2 rounded-full bg-gradient-to-b from-amber-300 via-amber-500 to-amber-800 shadow" />
          <div className="mt-1 h-9 w-4 rounded-b-full bg-gradient-to-b from-amber-300 to-amber-700" />
        </div>
      </div>

      <div
        className={`curtain-drapery-right origin-right absolute inset-y-0 right-0 w-1/2 border-l-[5px] border-zari-amber transition-all duration-1000 ease-[cubic-bezier(0.72,0,0.22,1)] ${
          parting
            ? "translate-x-full scale-x-50 opacity-80"
            : "translate-x-0 scale-x-100"
        }`}
      >
        {/* Subtle Gold Tassel Tieback on Right Edge */}
        <div className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 flex-col items-center opacity-90">
          <div className="h-24 w-2 rounded-full bg-gradient-to-b from-amber-300 via-amber-500 to-amber-800 shadow" />
          <div className="mt-1 h-9 w-4 rounded-b-full bg-gradient-to-b from-amber-300 to-amber-700" />
        </div>
      </div>

      {/* Center Silk Invitation Plaque Resting Over the Draped Curtains */}
      <div
        className={`relative z-20 mx-4 mt-10 w-full max-w-2xl transition-all duration-700 ${
          parting ? "opacity-0 scale-90" : "opacity-100 scale-100"
        }`}
      >
        <div className="rounded-[44px] border-2 border-zari-amber/90 bg-honey-ivory/96 px-6 py-8 sm:px-12 sm:py-11 text-center shadow-[0_35px_100px_rgba(24,2,10,0.62)] backdrop-blur-sm">
          <p className="font-marathi text-base sm:text-lg text-tangerine tracking-wide">
            {MARATHI_INVITE.invocation} · {MARATHI_INVITE.shubhmangal}
          </p>

          <p className="mt-2 text-xs uppercase tracking-[0.28em] text-tamarind-muted font-medium">
            Sasneh Nimantran · Dear {guestName}
          </p>

          {/* Sculptural Couture Couple Names & Parent Lineage */}
          <div className="mt-5 grid gap-4 sm:grid-cols-11 items-center border-y border-zari-amber/40 py-6">
            <div className="sm:col-span-5">
              <h1 className="font-serif text-5xl sm:text-7xl font-semibold tracking-tight text-rani-magenta leading-none">
                {MARATHI_INVITE.brideFirst}
              </h1>
              <p className="mt-2 text-xs sm:text-sm leading-snug text-peacock-teal font-medium">
                {MARATHI_INVITE.brideParents}
              </p>
            </div>

            <div className="sm:col-span-1 flex justify-center">
              <span className="font-script text-5xl sm:text-6xl text-gold-couture leading-none">
                &amp;
              </span>
            </div>

            <div className="sm:col-span-5">
              <p className="font-serif text-5xl sm:text-7xl font-semibold tracking-tight text-rani-magenta leading-none">
                {MARATHI_INVITE.groomFirst}
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-snug text-peacock-teal font-medium">
                {MARATHI_INVITE.groomParents}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.24em] text-tamarind-muted font-medium">
            {MARATHI_INVITE.dates} · {MARATHI_INVITE.city}
          </p>

          <button
            type="button"
            onClick={handlePart}
            className="mt-6 inline-flex items-center gap-3 rounded-full border-2 border-zari-amber bg-paithani-rani px-10 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-honey-ivory shadow-[0_16px_40px_rgba(92,11,43,0.4)] transition hover:scale-[1.03]"
          >
            <span className="font-marathi text-base font-normal normal-case tracking-normal text-halad-gold">
              अंतरपाट
            </span>
            Draw Back the Curtains
          </button>
        </div>
      </div>
    </div>
  );
}
