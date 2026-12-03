import React from "react";
import Image from "next/image";
import { ArrowDown, Sparkles } from "lucide-react";
import { COUPLE } from "../data/kalyanamData";
import { MangoMarigoldToran } from "./Illustrations";
import PetalDrift from "./PetalDrift";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#5B0E18] text-[#FFF9EE]"
    >
      {/* Full-bleed Romantic Mandapam Photograph */}
      <div className="absolute inset-0">
        <Image
          src="/invite/meera-karthik-wedding/images/hero-mandapam.jpg"
          alt="Meera and Karthik beneath the marigold mandapam"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />
        {/* Warm sunlit kumkum-and-marigold editorial gradient wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(64,12,17,0.72) 0%, rgba(74,16,20,0.28) 38%, rgba(74,16,20,0.52) 68%, rgba(105,18,22,0.92) 100%)",
          }}
        />
      </div>

      {/* Floating Marigold & Jasmine Petals */}
      <PetalDrift />

      {/* Top Mango Leaf & Marigold Toran */}
      <div className="relative z-20 pt-16 sm:pt-20">
        <MangoMarigoldToran />
      </div>

      {/* Main Typographic Hero Canvas (Zero Cards) */}
      <div className="relative z-20 max-w-6xl mx-auto px-5 sm:px-10 pt-8 pb-16 sm:pb-24 text-center flex flex-col items-center">
        <p className="font-devanagari text-base sm:text-xl text-[#FDE047] tracking-wider drop-shadow-sm mb-3">
          ॥ श्री गणेशाय नमः ॥ &nbsp;·&nbsp; शुभ विवाह &nbsp;·&nbsp; सुभ मुहूर्तम्
        </p>

        <p className="text-xs sm:text-sm uppercase tracking-[0.34em] font-semibold text-[#FEF3C7]/90 mb-5">
          Together with their families
        </p>

        <p className="font-editorial italic text-lg sm:text-2xl text-[#FFF9EE]/95 max-w-3xl leading-relaxed mb-6">
          {COUPLE.brideParents} <span className="text-[#FDE047] not-italic px-1">&amp;</span>{" "}
          {COUPLE.groomParents}
        </p>

        {/* Big Bold Display Typography */}
        <h1 className="font-display font-black tracking-tight leading-[0.9] text-[#FFF9EE] drop-shadow-[0_10px_30px_rgba(44,16,11,0.55)]">
          <span className="block text-[3.75rem] sm:text-[6.25rem] md:text-[8rem] lg:text-[9.25rem]">
            {COUPLE.bride}
          </span>
          <span className="block font-editorial italic font-semibold text-[2.75rem] sm:text-[4rem] md:text-[5rem] text-[#FACC15] -my-2 sm:-my-4">
            &amp;
          </span>
          <span className="block text-[3.75rem] sm:text-[6.25rem] md:text-[8rem] lg:text-[9.25rem]">
            {COUPLE.groom}
          </span>
        </h1>

        <div className="w-44 h-[2px] zari-hairline my-7" />

        <p className="font-editorial text-xl sm:text-3xl font-semibold text-[#FEF08A] tracking-wide">
          {COUPLE.weddingDates} &nbsp;·&nbsp; {COUPLE.venueNeighborhood}
        </p>

        <p className="mt-3 text-sm sm:text-base text-[#FFF9EE]/90 max-w-xl leading-relaxed">
          Three sunlit days of turmeric, nadaswaram melodies, Kanjeevaram silks, and seven sacred steps around Agni.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <a
            href="#rsvp"
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FACC15] via-[#F59E0B] to-[#EA580C] px-8 py-4 text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-[#2C100B] shadow-[0_12px_35px_rgba(245,158,11,0.45)] hover:scale-[1.03] active:scale-[0.98] transition-transform"
          >
            <Sparkles className="w-4 h-4" />
            Send Your Ashirwad &amp; RSVP
          </a>
          <a
            href="#ceremonies"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#FDE047]/80 px-7 py-3.5 text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-[#FFF9EE] hover:bg-[#FDE047]/15 transition-colors"
          >
            Explore Celebrations
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
