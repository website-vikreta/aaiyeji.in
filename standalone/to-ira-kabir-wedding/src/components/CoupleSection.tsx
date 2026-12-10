"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { WEDDING_META } from "@/data/weddingData";
import { LaceDivider } from "./RoyalOrnament";

const KEEPSAKE_NOTES = [
  {
    tag: "How It Feels",
    quote:
      "He still saves the corner piece of almond cake for her; she still keeps every boarding pass from every trip they've taken.",
    author: "Both of Us",
  },
  {
    tag: "Kabir on Ira",
    quote:
      "She turns every quiet room warm just by walking in—with jasmine in her hair and a notebook full of little sketches.",
    author: "Kabir",
  },
  {
    tag: "Ira on Kabir",
    quote:
      "In a crowded world, his voice is the calmest place I know. He makes ordinary Tuesday evenings feel like poetry.",
    author: "Ira",
  },
];

export default function CoupleSection() {
  const [noteIdx, setNoteIdx] = useState(0);
  const currentNote = KEEPSAKE_NOTES[noteIdx];

  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-rose-lace py-20 sm:py-28 text-ink border-y border-champagne/25"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Interactive Keepsake Postcard Stack + Family Blessings */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-mauve">
              With Blessings of Our Families
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-amethyst leading-tight">
              Two Families,{" "}
              <span className="font-editorial italic font-normal text-petal">
                One Joyful Home
              </span>
            </h2>
            <LaceDivider className="mt-4 w-48 h-6 justify-start" tone="amethyst" />

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-champagne/40 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
                <p className="font-script text-3xl text-amethyst">
                  {WEDDING_META.brideFull}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink/70">
                  {WEDDING_META.brideParents}
                </p>
              </div>
              <div className="rounded-2xl border border-champagne/40 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
                <p className="font-script text-3xl text-amethyst">
                  {WEDDING_META.groomFull}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink/70">
                  {WEDDING_META.groomParents}
                </p>
              </div>
            </div>

            {/* Interactive Love Postcard */}
            <div className="mt-7 relative rounded-3xl border border-petal/35 bg-porcelain p-6 sm:p-8 shadow-[0_20px_55px_rgba(75,35,64,0.1)]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-petal-soft/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-amethyst">
                  <Sparkles className="h-3 w-3 text-petal" />
                  {currentNote.tag}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setNoteIdx((prev) => (prev + 1) % KEEPSAKE_NOTES.length)
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-mauve hover:text-amethyst transition-colors cursor-pointer"
                >
                  Next Note
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="mt-4 font-editorial italic text-xl text-ink/85 leading-relaxed">
                “{currentNote.quote}”
              </p>

              <div className="mt-4 flex items-center justify-between">
                <span className="font-script text-2xl text-petal">
                  — {currentNote.author}
                </span>
                <div className="flex items-center gap-1.5">
                  {KEEPSAKE_NOTES.map((item, idx) => (
                    <button
                      key={item.tag}
                      type="button"
                      onClick={() => setNoteIdx(idx)}
                      aria-label={`Read note: ${item.tag}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === noteIdx ? "w-6 bg-amethyst" : "w-2 bg-amethyst/25"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Oval Porcelain Cameo Portrait */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md">
              <div
                className="pointer-events-none absolute -inset-4 cameo-oval border border-dashed border-champagne/65"
                aria-hidden="true"
              />
              <div className="relative aspect-[3/4] overflow-hidden cameo-oval border-[6px] border-white shadow-[0_28px_80px_rgba(75,35,64,0.18)]">
                <Image
                  src="/images/couple-royal-embrace.webp"
                  alt="Ira and Kabir standing hand-in-hand beneath a carved palace arch"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-champagne/50 bg-white px-5 py-2 shadow-md flex items-center gap-2">
                <Heart className="h-3.5 w-3.5 fill-petal text-petal" />
                <span className="font-editorial italic text-sm text-amethyst">
                  Soulmates · 16 Feb 2027
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
