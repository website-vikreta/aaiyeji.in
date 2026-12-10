"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, X } from "lucide-react";
import { EXHIBITION_CONFIG, ExhibitItem } from "@/config/exhibitionConfig";
import { BrassPlaque, GildedMuseumFrame } from "./MuseumOrnaments";

export function ExhibitGallery() {
  const { exhibits } = EXHIBITION_CONFIG;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedExhibit: ExhibitItem | null =
    selectedIndex !== null ? exhibits[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % exhibits.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + exhibits.length) % exhibits.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, exhibits.length]);

  return (
    <section id="exhibits" className="relative overflow-hidden">
      {/* Gallery Wing Header */}
      <div className="ivory-gallery-surface border-t border-[#704C3B]/20 pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85 }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="font-body text-[11px] font-semibold tracking-[0.28em] text-[#704C3B] uppercase">
                WING II · PERMANENT LOVE STORY GALLERY
              </p>
              <h2 className="mt-3 font-display text-3xl tracking-[0.1em] text-[#24221F] uppercase sm:text-5xl">
                Four Curated Exhibits
              </h2>
            </div>
            <p className="max-w-md font-editorial text-lg leading-relaxed italic text-[#24221F]/80 sm:text-xl">
              Step from room to room through the chapters that shaped this union.
              Select any framed work to read the curator&apos;s archival note.
            </p>
          </motion.div>
        </div>

        {/* EXHIBIT 01 – THE BEGINNING (Asymmetric wide left frame + right parchment placard) */}
        <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedIndex(0)}
                className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#704C3B]"
              >
                <GildedMuseumFrame variant="gold">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24221F]">
                    <Image
                      src={exhibits[0].image}
                      alt={exhibits[0].imageAlt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 55vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#24221F]/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-[#E9DFC9]/50 bg-[#24221F]/85 px-3.5 py-1.5 font-body text-[10px] tracking-[0.2em] text-[#E9DFC9] uppercase opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                      <Eye className="h-3 w-3 text-[#B49A70]" />
                      Inspect Exhibit
                    </span>
                  </div>
                </GildedMuseumFrame>
              </button>
            </div>

            <div className="lg:col-span-5 lg:pl-4">
              <div className="border-l-2 border-[#B49A70] pl-6 sm:pl-8">
                <span className="font-body text-[11px] font-semibold tracking-[0.28em] text-[#704C3B] uppercase">
                  {exhibits[0].exhibitNumber} · {exhibits[0].year}
                </span>
                <h3 className="mt-3 font-display text-2xl tracking-[0.08em] text-[#24221F] uppercase sm:text-3xl">
                  {exhibits[0].fullTitle}
                </h3>
                <p className="mt-2 font-editorial text-base italic text-[#704C3B]">
                  {exhibits[0].location} — {exhibits[0].medium}
                </p>
                <p className="mt-5 font-body text-sm leading-[1.85] text-[#24221F]/85 sm:text-[15px]">
                  {exhibits[0].shortDescription}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(0)}
                  className="mt-7 inline-flex items-center gap-2.5 border-b border-[#704C3B] pb-1 font-display text-[11px] tracking-[0.22em] text-[#24221F] uppercase transition-colors hover:border-[#B49A70] hover:text-[#704C3B]"
                >
                  <span>Read Curator&apos;s Note</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* EXHIBIT 02 – TWO WORLDS, ONE STORY (Deep Forest Green Wing, Portrait Right Frame) */}
      <div className="forest-wing-surface relative border-y border-[#B49A70]/30 py-24 text-[#E9DFC9] sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
          >
            <div className="order-2 lg:order-1 lg:col-span-5 lg:pr-6">
              <span className="inline-block border border-[#B49A70]/45 px-3 py-1 font-body text-[10px] tracking-[0.28em] text-[#B49A70] uppercase">
                {exhibits[1].exhibitNumber} · {exhibits[1].year}
              </span>
              <h3 className="mt-5 font-display text-2xl leading-snug tracking-[0.08em] text-[#F5F0E6] uppercase sm:text-3xl">
                {exhibits[1].fullTitle}
              </h3>
              <p className="mt-2 font-editorial text-lg italic text-[#B49A70]">
                {exhibits[1].location} · {exhibits[1].medium}
              </p>
              <p className="mt-6 font-body text-sm leading-[1.9] text-[#E9DFC9]/82 sm:text-[15px]">
                {exhibits[1].shortDescription}
              </p>
              <p className="mt-4 border-t border-[#B49A70]/20 pt-4 font-editorial text-lg leading-relaxed italic text-[#E9DFC9]/75">
                &ldquo;{exhibits[1].curatorNote}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSelectedIndex(1)}
                className="mt-7 inline-flex items-center gap-2.5 rounded-[2px] border border-[#B49A70]/60 px-5 py-2.5 font-display text-[10px] tracking-[0.22em] text-[#E9DFC9] uppercase transition-all hover:bg-[#B49A70] hover:text-[#24221F]"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Exhibition Detail</span>
              </button>
            </div>

            <div className="order-1 flex justify-center lg:order-2 lg:col-span-7 lg:justify-end">
              <button
                type="button"
                onClick={() => setSelectedIndex(1)}
                className="group w-full max-w-md text-left sm:max-w-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70]"
              >
                <GildedMuseumFrame variant="walnut">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#24221F]">
                    <Image
                      src={exhibits[1].image}
                      alt={exhibits[1].imageAlt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 40vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </GildedMuseumFrame>
                <div className="mt-5 flex justify-center">
                  <BrassPlaque
                    title={exhibits[1].exhibitNumber}
                    subtitle={exhibits[1].label}
                  />
                </div>
              </button>
            </div>
          </motion.article>
        </div>
      </div>

      {/* EXHIBIT 03 – THE PROPOSAL & EXHIBIT 04 – FOREVER BEGINS (Parchment Rotunda Wing) */}
      <div className="parchment-surface py-24 sm:py-32">
        <div className="mx-auto max-w-7xl space-y-24 px-5 sm:space-y-32 sm:px-8 lg:px-12">
          {/* EXHIBIT 03 – THE PROPOSAL (Arch-Topped Frame + Offset Provenance Card) */}
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 lg:col-start-2">
              <button
                type="button"
                onClick={() => setSelectedIndex(2)}
                className="group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#704C3B]"
              >
                <div className="gilded-frame rounded-t-[200px] sm:rounded-t-[260px]">
                  <div className="gilded-frame-inner rounded-t-[188px] sm:rounded-t-[246px]">
                    <div className="gilded-mat rounded-t-[176px] sm:rounded-t-[232px]">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[162px] bg-[#24221F] sm:rounded-t-[216px]">
                        <Image
                          src={exhibits[2].image}
                          alt={exhibits[2].imageAlt}
                          fill
                          sizes="(max-width: 1024px) 92vw, 45vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <div className="lg:col-span-4">
              <div className="border border-[#704C3B]/25 bg-[#E9DFC9]/65 p-7 shadow-sm backdrop-blur-xs sm:p-9">
                <p className="font-body text-[10px] font-semibold tracking-[0.28em] text-[#704C3B] uppercase">
                  {exhibits[2].exhibitNumber} · {exhibits[2].year}
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-[0.07em] text-[#24221F] uppercase">
                  {exhibits[2].fullTitle}
                </h3>
                <p className="mt-1.5 font-editorial text-base italic text-[#704C3B]">
                  {exhibits[2].location}
                </p>
                <div className="my-5 h-px w-14 bg-[#B49A70]" />
                <p className="font-body text-sm leading-[1.85] text-[#24221F]/85">
                  {exhibits[2].shortDescription}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(2)}
                  className="mt-6 inline-flex items-center gap-2 font-display text-[10px] tracking-[0.22em] text-[#26372F] uppercase underline decoration-[#B49A70] underline-offset-4 transition-colors hover:text-[#704C3B]"
                >
                  <span>Inspect Archival Card</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* EXHIBIT 04 – FOREVER BEGINS (Panoramic Exhibition Showcase) */}
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-6xl"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#704C3B]/20 pb-6 md:flex-row md:items-end">
              <div>
                <span className="font-body text-[11px] font-semibold tracking-[0.28em] text-[#704C3B] uppercase">
                  {exhibits[3].exhibitNumber} · {exhibits[3].year}
                </span>
                <h3 className="mt-2 font-display text-2xl tracking-[0.09em] text-[#24221F] uppercase sm:text-4xl">
                  {exhibits[3].fullTitle}
                </h3>
              </div>
              <p className="font-editorial text-lg italic text-[#26372F]">
                {exhibits[3].location} — {exhibits[3].medium}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedIndex(3)}
              className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#704C3B]"
            >
              <GildedMuseumFrame variant="gold">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#24221F]">
                  <Image
                    src={exhibits[3].image}
                    alt={exhibits[3].imageAlt}
                    fill
                    sizes="(max-width: 1280px) 94vw, 1100px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </GildedMuseumFrame>
            </button>

            <div className="mt-8 grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <p className="font-editorial text-2xl leading-relaxed italic text-[#26372F] md:col-span-7">
                {exhibits[3].shortDescription}
              </p>
              <div className="flex flex-col items-start md:col-span-5 md:items-end md:text-right">
                <p className="font-body text-sm leading-relaxed text-[#24221F]/78">
                  {exhibits[3].curatorNote}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(3)}
                  className="mt-4 inline-flex items-center gap-2 font-display text-[10px] tracking-[0.22em] text-[#704C3B] uppercase hover:text-[#24221F]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Open Full Frame</span>
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Interactive Curator's Inspection Lightbox Modal */}
      <AnimatePresence>
        {selectedExhibit ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#24221F]/90 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedExhibit.fullTitle}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-[#B49A70]/45 bg-[#F5F0E6] text-[#24221F] shadow-2xl lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close exhibit viewer"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#704C3B]/30 bg-[#F5F0E6]/90 text-[#24221F] transition-colors hover:bg-[#24221F] hover:text-[#F5F0E6]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative min-h-[280px] bg-[#24221F] sm:min-h-[380px] lg:col-span-7 lg:min-h-[520px]">
                <Image
                  src={selectedExhibit.image}
                  alt={selectedExhibit.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 60vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <span className="font-body text-[10px] font-semibold tracking-[0.28em] text-[#704C3B] uppercase">
                    {selectedExhibit.exhibitNumber} · {selectedExhibit.year}
                  </span>
                  <h4 className="mt-3 font-display text-2xl tracking-[0.07em] text-[#24221F] uppercase">
                    {selectedExhibit.label}
                  </h4>
                  <p className="mt-1 font-editorial text-lg italic text-[#704C3B]">
                    {selectedExhibit.location}
                  </p>
                  <p className="mt-1 font-body text-[11px] tracking-[0.16em] text-[#24221F]/60 uppercase">
                    Medium: {selectedExhibit.medium}
                  </p>

                  <div className="my-6 h-px w-16 bg-[#B49A70]" />

                  <p className="font-editorial text-xl leading-relaxed text-[#26372F]">
                    {selectedExhibit.shortDescription}
                  </p>
                  <p className="mt-4 font-body text-sm leading-[1.85] text-[#24221F]/80">
                    {selectedExhibit.curatorNote}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#704C3B]/20 pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + exhibits.length) % exhibits.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.2em] text-[#24221F] uppercase hover:text-[#704C3B]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Previous
                  </button>
                  <span className="font-body text-[10px] tracking-[0.22em] text-[#704C3B]">
                    {(selectedIndex ?? 0) + 1} / {exhibits.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % exhibits.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.2em] text-[#24221F] uppercase hover:text-[#704C3B]"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
