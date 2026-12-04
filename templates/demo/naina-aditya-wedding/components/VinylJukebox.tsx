"use client";

import React, { useState } from "react";
import { Disc3 } from "lucide-react";
import { VINYL_JUKEBOX } from "../data/filmyWeddingData";

export default function VinylJukebox() {
  const [activeIdx, setActiveIdx] = useState(0);
  const track = VINYL_JUKEBOX[activeIdx];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Left: Floating Vinyl Record + Sleeve Directly on Continuous Surface */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div
            className="relative z-10 flex h-56 w-56 sm:h-64 sm:w-64 flex-col justify-between rounded-2xl p-5 shadow-[0_24px_55px_rgba(66,18,35,0.22)]"
            style={{
              backgroundColor: track.sleeveColor,
              color:
                track.sleeveColor === "#F2B705" ? "#2B1518" : "#FBF4E6",
            }}
          >
            <span className="font-ticket text-[10px] font-bold uppercase tracking-widest opacity-85">
              {track.side}
            </span>
            <div>
              <p className="font-poster text-2xl sm:text-3xl leading-tight">
                {track.songTitle}
              </p>
              <p className="mt-1 text-xs italic opacity-90">{track.movie}</p>
            </div>
            <span className="text-[11px] uppercase tracking-wider opacity-80">
              Naina &amp; Aditya Wedding Songs
            </span>
          </div>

          <div className="hidden sm:flex -ml-20 h-52 w-52 items-center justify-center rounded-full border-4 border-marquee-gold/70 bg-[#2c121b] shadow-xl animate-vinyl-slow">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-cinema-cream/20">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-marquee-gold bg-poster-red">
                <div className="h-3.5 w-3.5 rounded-full bg-cinema-cream" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Open Lyric Notes & Song Selector */}
      <div className="lg:col-span-7 space-y-6">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-rail-mint">
            <Disc3 className="h-3.5 w-3.5 text-poster-red" />
            Sangeet &amp; Vows Anthology
          </p>
          <h3 className="mt-2 font-poster text-3xl sm:text-5xl text-midnight-reel">
            Songs That Tell Our Story
          </h3>
        </div>

        <div
          key={track.id}
          className="border-l-2 border-poster-red/75 pl-5 space-y-2"
        >
          <p className="font-poster text-xl sm:text-2xl italic leading-snug text-poster-red">
            {track.lyricExcerpt}
          </p>
          <p className="text-sm sm:text-base text-reel-muted leading-relaxed">
            {track.coupleNote}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          {VINYL_JUKEBOX.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition border ${
                idx === activeIdx
                  ? "border-midnight-reel bg-midnight-reel text-marquee-gold"
                  : "border-marquee-gold/55 text-midnight-reel hover:border-midnight-reel"
              }`}
            >
              0{idx + 1} · {item.songTitle}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
