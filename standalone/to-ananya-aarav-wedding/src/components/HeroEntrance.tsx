"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { EXHIBITION_CONFIG } from "@/config/exhibitionConfig";

interface HeroEntranceProps {
  onEnterExhibition: () => void;
  hasEntered: boolean;
}

export function HeroEntrance({ onEnterExhibition, hasEntered }: HeroEntranceProps) {
  const { museum, couple } = EXHIBITION_CONFIG;

  return (
    <section
      id="entrance"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#24221F] text-[#E9DFC9]"
    >
      {/* Grand museum rotunda photograph with gentle cinematic slow zoom */}
      <motion.div
        initial={{ scale: 1.09, opacity: 0.7 }}
        animate={{ scale: 1.01, opacity: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={museum.heroImage}
          alt={museum.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Chiaroscuro atmospheric overlays for museum depth and legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(36, 34, 31, 0.34) 0%, rgba(36, 34, 31, 0.74) 68%, rgba(24, 22, 20, 0.92) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(36,34,31,0.58) 0%, rgba(36,34,31,0.12) 38%, rgba(36,34,31,0.78) 100%)",
        }}
      />

      {/* Classical architectural arch inner hairline framing */}
      <div className="pointer-events-none absolute inset-4 rounded-t-[240px] border border-[#B49A70]/25 sm:inset-8 sm:rounded-t-[360px]" />
      <div className="pointer-events-none absolute inset-6 rounded-t-[228px] border border-[#E9DFC9]/10 sm:inset-11 sm:rounded-t-[344px]" />

      {/* Center Vestibule Typography */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-10 pb-14 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-body text-[10px] font-medium tracking-[0.34em] text-[#B49A70] uppercase sm:text-xs"
        >
          {museum.name} · {museum.catalogCode}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#B49A70]/80 to-transparent sm:w-32"
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl leading-[1.16] font-normal tracking-[0.14em] text-[#F5F0E6] uppercase sm:text-5xl md:text-6xl"
        >
          {museum.exhibitionTitle}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 flex flex-col items-center"
        >
          <span className="font-editorial text-4xl font-normal italic tracking-wide text-[#E9DFC9] sm:text-6xl md:text-[4.25rem]">
            {couple.displayNames}
          </span>
          <span className="mt-2 font-body text-[11px] tracking-[0.26em] text-[#B49A70] uppercase">
            {couple.weddingWeekendDisplay} · {couple.weddingCityDisplay}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.8 }}
          className="mt-7 max-w-xl font-editorial text-xl leading-relaxed italic text-[#E9DFC9]/90 sm:text-2xl"
        >
          &ldquo;{museum.subtitle}&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.0 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={onEnterExhibition}
            className="group relative inline-flex items-center gap-3.5 overflow-hidden rounded-[2px] border border-[#B49A70] bg-[#24221F]/70 px-8 py-4 font-display text-xs font-medium tracking-[0.26em] text-[#F5F0E6] uppercase shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-500 hover:bg-[#B49A70] hover:text-[#24221F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70] sm:px-10 sm:py-4.5"
          >
            <span>{museum.ctaLabel}</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>

          <span className="font-body text-[10px] tracking-[0.22em] text-[#E9DFC9]/60 uppercase">
            {hasEntered
              ? "Gallery wings open · Scroll to continue"
              : "Click to open the exhibition doors & ambient score"}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
