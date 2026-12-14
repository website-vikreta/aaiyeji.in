import React from "react";
import { COUPLE } from "@/data/kalyanamData";
import { MangoMarigoldToran, TempleGopuramSkyline } from "./Illustrations";

export default function Footer() {
  return (
    <footer className="bg-[#5B0E18] text-[#FFF9EE] relative overflow-hidden">
      <MangoMarigoldToran />

      <div className="max-w-5xl mx-auto px-5 sm:px-10 pt-10 pb-8 text-center">
        <p className="font-devanagari text-xl sm:text-2xl text-[#FDE047]">
          ॥ मांगल्य तन्तुनानेन मम जीवन हेतुना · शुभमस्तु ॥
        </p>

        <h2 className="mt-5 font-display font-black text-4xl sm:text-6xl tracking-tight">
          {COUPLE.bride}{" "}
          <span className="font-editorial italic font-semibold text-[#FACC15]">
            &amp;
          </span>{" "}
          {COUPLE.groom}
        </h2>

        <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#FEF3C7]/90">
          {COUPLE.weddingDates} · {COUPLE.venueName} · {COUPLE.venueNeighborhood}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.24em] font-semibold text-[#FDE047]/90">
          <a href="#top" className="hover:text-[#FFF9EE] transition-colors">
            Top
          </a>
          <a href="#story" className="hover:text-[#FFF9EE] transition-colors">
            Our Story
          </a>
          <a href="#ceremonies" className="hover:text-[#FFF9EE] transition-colors">
            Muhurtham
          </a>
          <a href="#venue" className="hover:text-[#FFF9EE] transition-colors">
            Courtyard
          </a>
          <a href="#gallery" className="hover:text-[#FFF9EE] transition-colors">
            Moments
          </a>
          <a href="#rsvp" className="hover:text-[#FFF9EE] transition-colors">
            Ashirwad
          </a>
        </div>

        <p className="mt-8 text-xs tracking-[0.2em] uppercase text-[#FEF3C7]/60">
          Crafted with marigold, silk &amp; gratitude · {COUPLE.hashtag}
        </p>
      </div>

      <div className="text-[#FBBF24]">
        <TempleGopuramSkyline className="h-20 sm:h-28" />
      </div>
      <p className="relative z-10 mt-8 px-4 pb-6 text-center text-[11px] uppercase tracking-[0.2em] text-[#FEF3C7]/80">
        Designed with <span aria-label="love">♥</span> by{" "}
        <a href="https://aaiyeji.in" target="_blank" rel="noopener" className="underline underline-offset-4 hover:opacity-80">
          aaiyeji.in
        </a>
      </p>
    </footer>
  );
}
