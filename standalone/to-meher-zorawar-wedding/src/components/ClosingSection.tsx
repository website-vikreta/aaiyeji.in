"use client";

import React from "react";
import { ArrowUp, Heart } from "lucide-react";
import { PUNJABI_META } from "@/data/punjabiWeddingData";
import { PhulkariCrest, PhulkariDiamondDivider } from "./PunjabiOrnament";

export default function ClosingSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-jago-night text-center text-khaddar">
      <div className="phulkari-border-strip w-full" aria-hidden="true" />
      <div className="mx-auto max-w-3xl px-6 py-20 flex flex-col items-center">
        <PhulkariCrest className="h-16 w-16 text-sarson mb-4" />

        <p className="font-script text-4xl sm:text-5xl text-sarson">
          Waheguru Ji Bless Always
        </p>

        <h2 className="mt-2 font-festive text-3xl sm:text-4xl text-khaddar">
          {PUNJABI_META.bride}{" "}
          <span className="font-editorial italic text-sarson">&amp;</span>{" "}
          {PUNJABI_META.groom}
        </h2>

        <PhulkariDiamondDivider className="mt-4 w-48 h-6" />

        <p className="mt-4 max-w-xl font-editorial italic text-lg text-khaddar/90">
          “Come hungry for Amritsari warmth, ready to dance to every dhol beat,
          and stay for a lifetime of joyful memories.”
        </p>

        <p className="mt-5 text-xs uppercase tracking-[0.26em] text-sarson">
          {PUNJABI_META.datesLabel} · {PUNJABI_META.venueTitle}
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-sarson/50 bg-white/10 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-sarson hover:bg-sarson hover:text-ink transition-colors cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Back to Top
        </button>

        <p className="mt-10 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-khaddar/60">
          Rab Rakha · Crafted with{" "}
          <Heart className="h-3 w-3 fill-sarson text-sarson" /> for{" "}
          {PUNJABI_META.brand}
        </p>
      </div>
    </footer>
  );
}
