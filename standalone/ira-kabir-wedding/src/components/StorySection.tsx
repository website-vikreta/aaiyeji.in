"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Feather, Heart } from "lucide-react";
import { LOVE_CHAPTERS } from "@/data/weddingData";
import { LaceDivider } from "./RoyalOrnament";

export default function StorySection() {
  const [activeChapterId, setActiveChapterId] = useState(LOVE_CHAPTERS[0].id);
  const [perspective, setPerspective] = useState<"ira" | "kabir">("ira");

  const activeChapter =
    LOVE_CHAPTERS.find((c) => c.id === activeChapterId) ?? LOVE_CHAPTERS[0];

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-champagne-silk py-22 sm:py-28 text-ink"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-mauve">
            An Illuminated Love Timeline
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-amethyst">
            How Two Paths Became One
          </h2>
          <LaceDivider className="mt-4 w-52 h-6" tone="amethyst" />
        </div>

        {/* Horizontal Ribbon Chapter Selector */}
        <div className="mt-10 relative mx-auto max-w-4xl">
          <div
            className="hidden sm:block absolute top-1/2 left-8 right-8 h-px -translate-y-1/2 bg-champagne/45"
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
            {LOVE_CHAPTERS.map((chapter) => {
              const selected = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveChapterId(chapter.id)}
                  className={`rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                    selected
                      ? "border-amethyst bg-amethyst text-porcelain shadow-[0_14px_34px_rgba(75,35,64,0.22)] -translate-y-0.5"
                      : "border-champagne/45 bg-white/85 text-ink hover:border-petal hover:bg-white"
                  }`}
                >
                  <span
                    className={`block text-[10px] font-semibold uppercase tracking-[0.24em] ${
                      selected ? "text-champagne-light" : "text-mauve"
                    }`}
                  >
                    {chapter.chapterNumber}
                  </span>
                  <span className="mt-1 block font-display text-sm sm:text-base font-semibold leading-snug">
                    {chapter.title}
                  </span>
                  <span
                    className={`mt-1 block text-[11px] ${
                      selected ? "text-porcelain/75" : "text-ink/55"
                    }`}
                  >
                    {chapter.dateLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Double-Spread Parchment Folio */}
        <div className="mt-10 rounded-[2rem] border border-champagne/45 bg-white/90 p-5 sm:p-8 lg:p-10 shadow-[0_26px_75px_rgba(75,35,64,0.1)] backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-champagne/35">
                <Image
                  src={activeChapter.image}
                  alt={activeChapter.imageAlt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-petal-soft/60 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-amethyst">
                {activeChapter.dateLabel}
              </span>

              <h3 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-amethyst leading-tight">
                {activeChapter.title}
              </h3>
              <p className="mt-1.5 font-editorial italic text-lg text-ink/65">
                {activeChapter.subtitle}
              </p>

              {/* Perspective Toggle */}
              <div className="mt-5 inline-flex rounded-full border border-amethyst/15 bg-rosewater p-1">
                <button
                  type="button"
                  onClick={() => setPerspective("ira")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                    perspective === "ira"
                      ? "bg-amethyst text-porcelain shadow-sm"
                      : "text-ink/70 hover:text-amethyst"
                  }`}
                >
                  <Heart className="h-3 w-3" />
                  Ira&apos;s Memory
                </button>
                <button
                  type="button"
                  onClick={() => setPerspective("kabir")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                    perspective === "kabir"
                      ? "bg-amethyst text-porcelain shadow-sm"
                      : "text-ink/70 hover:text-amethyst"
                  }`}
                >
                  <Feather className="h-3 w-3" />
                  Kabir&apos;s Memory
                </button>
              </div>

              <blockquote className="mt-5 rounded-2xl border border-champagne/35 bg-porcelain/90 p-5 sm:p-6">
                <p className="font-editorial italic text-lg sm:text-xl text-ink/85 leading-relaxed">
                  “{perspective === "ira" ? activeChapter.iraNote : activeChapter.kabirNote}”
                </p>
                <footer className="mt-3 font-script text-2xl text-petal">
                  — {perspective === "ira" ? "With love, Ira" : "Always yours, Kabir"}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
