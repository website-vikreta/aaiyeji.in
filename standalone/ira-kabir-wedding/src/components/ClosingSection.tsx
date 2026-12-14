"use client";

import React from "react";
import { ArrowUp, Heart } from "lucide-react";
import { WEDDING_META } from "@/data/weddingData";
import { LaceDivider, RoyalCameoCrest } from "./RoyalOrnament";

export default function ClosingSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-starlight-sky py-20 sm:py-24 text-center text-porcelain">
      <div className="mx-auto max-w-3xl px-6 flex flex-col items-center">
        <RoyalCameoCrest className="h-16 w-16 text-champagne-light mb-4" />

        <p className="font-script text-4xl sm:text-5xl text-petal-soft">
          With All Our Love
        </p>

        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-porcelain">
          {WEDDING_META.bride}{" "}
          <span className="font-editorial italic text-champagne-light">&amp;</span>{" "}
          {WEDDING_META.groom}
        </h2>

        <LaceDivider className="mt-4 w-48 h-6" tone="light" />

        <p className="mt-4 max-w-xl font-editorial italic text-lg text-porcelain/80">
          “Your presence in our lives is the dearest blessing we could ever ask
          for. We cannot wait to celebrate beneath the Hyderabad stars.”
        </p>

        <p className="mt-5 text-xs uppercase tracking-[0.26em] text-champagne-light/85">
          {WEDDING_META.datesLabel} · {WEDDING_META.venueTitle}
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-champagne-light/35 bg-white/8 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-light hover:bg-champagne-light hover:text-starlight-deep transition-colors cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Back to Top
        </button>

        <p className="mt-10 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-porcelain/50">
          Crafted with <Heart className="h-3 w-3 fill-petal text-petal" /> for {WEDDING_META.brand}
        </p>
      </div>
    </footer>
  );
}
