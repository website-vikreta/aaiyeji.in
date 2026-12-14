"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { EXHIBITION_CONFIG } from "@/config/exhibitionConfig";
import { ClassicalDivider } from "./MuseumOrnaments";

export function ClosingSection() {
  const { closing, couple, museum } = EXHIBITION_CONFIG;

  return (
    <footer
      id="closing"
      className="relative overflow-hidden bg-[#24221F] text-[#E9DFC9]"
    >
      {/* Atmospheric twilight museum courtyard backdrop */}
      <div className="relative min-h-[76vh] w-full py-28 sm:py-36">
        <Image
          src={closing.image}
          alt={closing.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(36,34,31,0.88) 0%, rgba(36,34,31,0.58) 50%, rgba(24,22,20,0.95) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <p className="font-body text-[11px] font-medium tracking-[0.3em] text-[#B49A70] uppercase">
              {museum.name} · FINALE
            </p>

            <h2 className="mt-6 font-display text-2xl leading-[1.28] tracking-[0.14em] text-[#F5F0E6] uppercase sm:text-4xl md:text-5xl">
              {closing.heading}
            </h2>

            <p className="mt-5 font-editorial text-2xl italic text-[#E9DFC9]/90 sm:text-3xl">
              {closing.subtext}
            </p>

            <ClassicalDivider dark />

            <p className="font-editorial text-4xl italic text-[#F5F0E6] sm:text-5xl">
              {couple.displayNames}
            </p>
            <p className="mt-2 font-body text-xs tracking-[0.28em] text-[#B49A70] uppercase">
              {couple.weddingDateDisplay} · {couple.weddingCityDisplay}
            </p>

            <a
              href="#entrance"
              className="mt-12 inline-flex items-center gap-2.5 rounded-[2px] border border-[#B49A70]/50 px-6 py-3 font-display text-[10px] tracking-[0.24em] text-[#E9DFC9] uppercase transition-all hover:border-[#B49A70] hover:bg-[#B49A70] hover:text-[#24221F]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Return to Museum Entrance</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Colophon Bar */}
      <div className="border-t border-[#B49A70]/20 bg-[#1B1917] px-6 py-5 text-center">
        <p className="font-body text-[10px] tracking-[0.22em] text-[#E9DFC9]/55 uppercase">
          {museum.name} · {museum.exhibitionTitle} · {couple.displayNames}
        </p>
      </div>
    </footer>
  );
}
