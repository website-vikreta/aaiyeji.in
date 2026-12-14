"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_SHOTS } from "@/data/punjabiWeddingData";
import { PhulkariDiamondDivider } from "./PunjabiOrnament";

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : prev === 0 ? GALLERY_SHOTS.length - 1 : prev - 1
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : prev === GALLERY_SHOTS.length - 1 ? 0 : prev + 1
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  const activeShot =
    selectedIndex !== null ? GALLERY_SHOTS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-paranda-chevron py-20 sm:py-26 text-ink"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-phulkari px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-khaddar">
            Colours of Punjab
          </span>
          <h2 className="mt-3 font-festive text-4xl sm:text-5xl text-phulkari">
            Phulkari Moments &amp; Memories
          </h2>
          <PhulkariDiamondDivider className="mt-3 w-52 h-6" />
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_SHOTS.map((shot, idx) => (
            <button
              key={shot.tag}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative overflow-hidden rounded-3xl border-2 border-phulkari/20 bg-white p-2.5 text-left shadow-[0_16px_45px_rgba(126,18,69,0.12)] transition-all hover:-translate-y-1 hover:border-phulkari cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-khaddar/90 text-phulkari opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="px-2 pt-3 pb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-bagh">
                  {shot.tag}
                </span>
                <p className="mt-1 font-editorial italic text-base text-ink/85 leading-snug">
                  {shot.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeShot && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.tag}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-jago-deep/94 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl border-2 border-sarson bg-khaddar p-4 sm:p-6 text-ink shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-phulkari text-khaddar hover:bg-chooda transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-jago-deep">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-phulkari">
                  {activeShot.tag}
                </p>
                <p className="mt-1 font-editorial italic text-lg text-ink">
                  {activeShot.caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      selectedIndex === 0 ? GALLERY_SHOTS.length - 1 : selectedIndex - 1
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-phulkari/30 text-phulkari hover:bg-phulkari hover:text-khaddar transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      selectedIndex === GALLERY_SHOTS.length - 1 ? 0 : selectedIndex + 1
                    )
                  }
                  aria-label="Next photo"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-phulkari/30 text-phulkari hover:bg-phulkari hover:text-khaddar transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
