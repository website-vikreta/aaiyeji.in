"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Drum, Heart, MapPin, Sparkles } from "lucide-react";
import { PUNJABI_META } from "@/data/punjabiWeddingData";
import { playDholAndTumbi } from "./AmbientDholEffects";
import { HangingKalira, PhulkariCrest, PhulkariDiamondDivider } from "./PunjabiOrnament";

export default function HeroSection() {
  const [dholCount, setDholCount] = useState(108);
  const [beating, setBeating] = useState(false);

  const handleBeatDhol = () => {
    setDholCount((c) => c + 1);
    setBeating(true);
    window.setTimeout(() => setBeating(false), 600);
    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtor();
      playDholAndTumbi(ctx);
    } catch {
      // Ignore audio errors
    }
  };

  return (
    <section className="relative overflow-hidden bg-phulkari-silk-magenta text-khaddar">
      {/* Top Phulkari Embroidered Border Strip */}
      <div className="phulkari-border-strip w-full" aria-hidden="true" />

      {/* Hanging Swaying Golden Kalire on Left & Right */}
      <div className="pointer-events-none hidden lg:block absolute top-2 left-10 text-marigold animate-kalire-sway z-10">
        <HangingKalira className="w-20 h-44" />
      </div>
      <div
        className="pointer-events-none hidden lg:block absolute top-2 right-10 text-marigold animate-kalire-sway z-10"
        style={{ animationDelay: "1.2s" }}
      >
        <HangingKalira className="w-20 h-44" />
      </div>

      <div className="mx-auto max-w-6xl px-6 sm:px-10 pt-12 pb-16 sm:pt-16 sm:pb-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-marigold/50 bg-phulkari-deep/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-marigold shadow-sm backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-marigold" />
          <span>Ik Onkar · Waheguru Ji Da Shukrana</span>
        </div>

        <p className="mt-5 font-script text-4xl sm:text-5xl text-marigold drop-shadow">
          Sat Sri Akal &amp; Heartfelt Welcome
        </p>

        <h1 className="mt-2 font-festive text-5xl sm:text-7xl lg:text-[5.5rem] tracking-tight leading-[1.02] text-khaddar drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
          {PUNJABI_META.bride}{" "}
          <span className="font-editorial italic font-normal text-marigold">&amp;</span>{" "}
          {PUNJABI_META.groom}
        </h1>

        <div className="mt-4">
          <PhulkariDiamondDivider className="w-60 h-7" />
        </div>

        <p className="mt-3 max-w-2xl mx-auto font-editorial italic text-xl sm:text-2xl text-khaddar/90 leading-relaxed">
          With full hearts, beating dhols, and phulkari blessings, the Gill &amp;
          Sandhu families invite you to celebrate three vibrant days of Punjabi
          love and Anand Karaj in Amritsar.
        </p>

        <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]">
          <span className="rounded-full bg-marigold px-4 py-2 text-ink shadow-md font-bold">
            {PUNJABI_META.datesLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-marigold/45 bg-phulkari-deep/75 px-4 py-2 text-khaddar">
            <MapPin className="h-3.5 w-3.5 text-marigold" />
            {PUNJABI_META.venueTitle} · Amritsar
          </span>
        </div>

        {/* Center Panoramic Phulkari Haveli Showcase + Interactive Dhol Button */}
        <div className="relative mt-10 mx-auto max-w-4xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border-4 border-marigold shadow-[0_32px_90px_rgba(0,0,0,0.45)]">
            <Image
              src="/images/punjabi-phulkari-hero.webp"
              alt="Sunlit Punjabi haveli courtyard dressed in magenta, mustard, and emerald Phulkari drapes and dhol drums"
              fill
              priority
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(78,9,41,0.08) 52%, rgba(36,17,24,0.75) 100%)",
              }}
            />

            <div className="absolute top-4 left-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-khaddar/95 text-phulkari shadow-md backdrop-blur-sm">
              <PhulkariCrest className="h-11 w-11" />
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-marigold/55 bg-phulkari-deep/92 px-5 py-3 text-left text-khaddar backdrop-blur-md">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-marigold">
                  Interactive Shagun
                </p>
                <p className="font-editorial italic text-base sm:text-lg text-khaddar">
                  Tap the dhol to shower Meher &amp; Zorawar with{" "}
                  <strong className="font-display not-italic text-marigold">
                    {dholCount}
                  </strong>{" "}
                  blessings!
                </p>
              </div>
              <button
                type="button"
                onClick={handleBeatDhol}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full bg-marigold px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-ink shadow-md transition-transform cursor-pointer hover:scale-105 hover:bg-khaddar ${
                  beating ? "scale-110 ring-4 ring-khaddar/60" : ""
                }`}
              >
                <Drum className="h-4 w-4 text-phulkari" />
                Beat the Dhol!
                <Heart className="h-3.5 w-3.5 fill-chooda text-chooda" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Phulkari Stitched Strip */}
      <div className="phulkari-border-strip w-full" aria-hidden="true" />
    </section>
  );
}
