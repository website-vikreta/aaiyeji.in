"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";
import { SEVEN_LOVE_VOWS } from "@/data/weddingData";
import { LaceDivider } from "./RoyalOrnament";

export default function LoveVowsSection() {
  const [pinnedNumber, setPinnedNumber] = useState<string>("01");

  return (
    <section
      id="vows"
      className="relative overflow-hidden bg-porcelain-lattice py-22 sm:py-28 text-ink border-t border-champagne/25"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-mauve">
            Handwritten Promises
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-amethyst">
            Seven Promises of Forever
          </h2>
          <LaceDivider className="mt-4 w-52 h-6" tone="amethyst" />
          <p className="mt-3 font-editorial italic text-lg text-ink/70">
            Select any keepsake seal to highlight the promise closest to your heart.
          </p>
        </div>

        {/* 7-Tile Bento Keepsake Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SEVEN_LOVE_VOWS.map((vow, idx) => {
            const isPinned = pinnedNumber === vow.number;
            const isHeroSpan = idx === 6;

            return (
              <button
                key={vow.number}
                type="button"
                onClick={() => setPinnedNumber(vow.number)}
                className={`group text-left rounded-3xl border p-6 sm:p-7 transition-all duration-300 cursor-pointer ${
                  isHeroSpan ? "md:col-span-2 lg:col-span-3" : ""
                } ${
                  isPinned
                    ? "border-amethyst bg-amethyst text-porcelain shadow-[0_22px_60px_rgba(75,35,64,0.22)] -translate-y-0.5"
                    : "border-champagne/40 bg-white/85 text-ink hover:border-petal hover:bg-white shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] ${
                      isPinned
                        ? "bg-white/15 text-champagne-light"
                        : "bg-petal-soft/55 text-amethyst"
                    }`}
                  >
                    <span>{vow.number}</span>
                    <span>·</span>
                    <span>{vow.sanskritOrUrdu}</span>
                  </span>

                  <Heart
                    className={`h-4 w-4 transition-transform group-hover:scale-110 ${
                      isPinned
                        ? "fill-petal text-petal"
                        : "text-petal/60"
                    }`}
                  />
                </div>

                <h3
                  className={`mt-4 font-display text-xl sm:text-2xl font-semibold ${
                    isPinned ? "text-champagne-light" : "text-amethyst"
                  }`}
                >
                  {vow.title}
                </h3>

                <p
                  className={`mt-2.5 font-editorial italic text-base sm:text-lg leading-relaxed ${
                    isPinned ? "text-porcelain/90" : "text-ink/75"
                  }`}
                >
                  “{vow.promise}”
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
