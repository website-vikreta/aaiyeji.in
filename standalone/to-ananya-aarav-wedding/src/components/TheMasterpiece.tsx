"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { EXHIBITION_CONFIG } from "@/config/exhibitionConfig";
import {
  BrassPlaque,
  ClassicalDivider,
  OrnateCornerFiligree,
} from "./MuseumOrnaments";

export function TheMasterpiece() {
  const { masterpiece } = EXHIBITION_CONFIG;
  const [unveilKey, setUnveilKey] = useState(0);

  return (
    <section
      id="masterpiece"
      className="forest-wing-surface relative overflow-hidden border-t border-[#B49A70]/30 py-24 text-[#E9DFC9] sm:py-32"
    >
      {/* Overhead warm museum spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(180,154,112,0.45) 0%, rgba(38,55,47,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="text-center"
        >
          <p className="font-body text-[11px] font-semibold tracking-[0.28em] text-[#B49A70] uppercase">
            {masterpiece.wingLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-[0.14em] text-[#F5F0E6] uppercase sm:text-5xl">
            {masterpiece.heading}
          </h2>
          <p className="mt-3 font-editorial text-xl italic text-[#E9DFC9]/85">
            {masterpiece.subtitle}
          </p>
        </motion.div>

        {/* Large Ornate Antique Gold Frame with Velvet Unveiling Animation */}
        <motion.div
          key={unveilKey}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 max-w-3xl"
        >
          <div className="gilded-frame relative rounded-[3px] shadow-[0_38px_90px_-15px_rgba(0,0,0,0.75)]">
            <div className="gilded-frame-inner">
              <div className="gilded-mat relative overflow-hidden">
                {/* Inner Invitation Parchment Canvas */}
                <div className="parchment-surface relative overflow-hidden border border-[#704C3B]/35 px-6 py-14 text-center text-[#24221F] sm:px-14 sm:py-20">
                  <OrnateCornerFiligree position="tl" />
                  <OrnateCornerFiligree position="tr" />
                  <OrnateCornerFiligree position="bl" />
                  <OrnateCornerFiligree position="br" />

                  {/* Inner hairline arch frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 rounded-t-[160px] border border-[#B49A70]/35 sm:inset-9 sm:rounded-t-[220px]"
                  />

                  {/* Left & Right Museum Velvet Curtains that part smoothly to unveil the invitation */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: "0%" }}
                    whileInView={{ x: "-102%" }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 1.45,
                      delay: 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[#B49A70]/60 bg-gradient-to-r from-[#1A2620] via-[#26372F] to-[#1F2E27]"
                  />
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: "0%" }}
                    whileInView={{ x: "102%" }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 1.45,
                      delay: 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[#B49A70]/60 bg-gradient-to-l from-[#1A2620] via-[#26372F] to-[#1F2E27]"
                  />

                  {/* Invitation Typography revealed inside the frame */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.1, delay: 0.55 }}
                    className="relative z-10 mx-auto max-w-xl"
                  >
                    <p className="font-body text-[10px] font-semibold tracking-[0.3em] text-[#704C3B] uppercase">
                      {masterpiece.plateNumber}
                    </p>

                    <p className="mt-6 font-editorial text-lg leading-relaxed italic text-[#24221F]/85 sm:text-xl">
                      {masterpiece.invitationPrelude}
                    </p>

                    <div className="my-7 space-y-1 sm:my-9">
                      <h3 className="font-display text-3xl tracking-[0.1em] text-[#24221F] uppercase sm:text-5xl">
                        {masterpiece.brideName}
                      </h3>
                      <p className="font-editorial text-2xl italic text-[#704C3B] sm:text-3xl">
                        &amp;
                      </p>
                      <h3 className="font-display text-3xl tracking-[0.1em] text-[#24221F] uppercase sm:text-5xl">
                        {masterpiece.groomName}
                      </h3>
                    </div>

                    <ClassicalDivider />

                    <div className="space-y-2">
                      <p className="font-display text-sm tracking-[0.14em] text-[#26372F] uppercase sm:text-base">
                        {masterpiece.date}
                      </p>
                      <p className="font-editorial text-lg italic text-[#704C3B]">
                        {masterpiece.timeNote}
                      </p>
                      <p className="pt-2 font-body text-xs font-semibold tracking-[0.2em] text-[#24221F] uppercase sm:text-sm">
                        {masterpiece.venue}
                      </p>
                    </div>

                    <p className="mx-auto mt-7 max-w-md font-editorial text-lg leading-relaxed italic text-[#24221F]/85 sm:text-xl">
                      &ldquo;{masterpiece.message}&rdquo;
                    </p>

                    <div className="mt-8 flex flex-col items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B49A70] bg-[#704C3B] font-display text-xs tracking-[0.14em] text-[#F5F0E6] shadow-inner">
                        {EXHIBITION_CONFIG.couple.monogram}
                      </span>
                      <span className="font-body text-[10px] tracking-[0.24em] text-[#704C3B] uppercase">
                        {masterpiece.signatureLine}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <BrassPlaque
              title={masterpiece.heading}
              subtitle={`${masterpiece.brideName} & ${masterpiece.groomName} · ${EXHIBITION_CONFIG.couple.weddingDateDisplay}`}
            />
            <button
              type="button"
              onClick={() => setUnveilKey((prev) => prev + 1)}
              className="inline-flex items-center gap-2 font-body text-[11px] tracking-[0.22em] text-[#B49A70] uppercase transition-colors hover:text-[#F5F0E6]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Unveiling</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
