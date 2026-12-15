"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EXHIBITION_CONFIG } from "@/config/exhibitionConfig";
import { BrassPlaque, ClassicalDivider, GildedMuseumFrame } from "./MuseumOrnaments";

export function IntroductionWing() {
  const { introduction, couple } = EXHIBITION_CONFIG;

  return (
    <section
      id="introduction"
      className="parchment-surface relative overflow-hidden border-t border-[#B49A70]/30 py-24 sm:py-32"
    >
      {/* Subtle architectural background columns on wide screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-6 hidden w-px bg-gradient-to-b from-transparent via-[#704C3B]/20 to-transparent lg:block xl:left-14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-6 hidden w-px bg-gradient-to-b from-transparent via-[#704C3B]/20 to-transparent lg:block xl:right-14"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Curatorial Editorial Essay Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-body text-[11px] font-semibold tracking-[0.28em] text-[#704C3B] uppercase">
              {introduction.wingLabel}
            </p>

            <h2 className="mt-4 font-editorial text-4xl leading-[1.12] font-normal text-[#24221F] sm:text-5xl lg:text-[3.4rem]">
              {introduction.heading}
            </h2>

            <div className="mt-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[#B49A70]" />
              <span className="font-display text-xs tracking-[0.22em] text-[#704C3B] uppercase">
                {couple.brideFullName} &amp; {couple.groomFullName}
              </span>
            </div>

            <p className="mt-8 font-editorial text-xl leading-relaxed italic text-[#26372F] sm:text-2xl">
              {introduction.lead}
            </p>

            <div className="mt-6 space-y-4 font-body text-sm leading-[1.85] text-[#24221F]/80 sm:text-[15px]">
              {introduction.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <ClassicalDivider />

            {/* Museum Provenance Ledger */}
            <dl className="grid grid-cols-1 gap-6 border-y border-[#704C3B]/20 py-6 sm:grid-cols-3">
              {introduction.provenanceFacts.map((item) => (
                <div key={item.label}>
                  <dt className="font-body text-[10px] font-semibold tracking-[0.24em] text-[#704C3B] uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 font-editorial text-lg font-medium text-[#24221F]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Large Framed Portrait of the Subjects */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center lg:col-span-6"
          >
            <div className="group w-full max-w-md sm:max-w-lg">
              <GildedMuseumFrame variant="gold">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#24221F]">
                  <Image
                    src={introduction.portraitImage}
                    alt={introduction.portraitAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Subtle museum glass sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-70"
                  />
                </div>
              </GildedMuseumFrame>

              <div className="mt-6 flex justify-center">
                <BrassPlaque
                  title={introduction.plaqueTitle}
                  subtitle={introduction.plaqueDetails}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
