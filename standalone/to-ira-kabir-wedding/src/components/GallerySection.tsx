"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_FRAMES } from "@/data/weddingData";
import { LaceDivider } from "./RoyalOrnament";

const ROTATIONS = [
  "-rotate-1",
  "rotate-1",
  "-rotate-1",
  "rotate-1",
  "-rotate-1",
  "rotate-1",
];

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : prev === 0 ? GALLERY_FRAMES.length - 1 : prev - 1
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : prev === GALLERY_FRAMES.length - 1 ? 0 : prev + 1
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  const activeFrame =
    selectedIndex !== null ? GALLERY_FRAMES[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-champagne-silk py-22 sm:py-28 text-ink border-b border-champagne/25"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-mauve">
            Pressed Petals &amp; Keepsakes
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-amethyst">
            A Gallery of Love &amp; Light
          </h2>
          <LaceDivider className="mt-4 w-52 h-6" tone="amethyst" />
        </div>

        {/* Polaroid / Framed Keepsake Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {GALLERY_FRAMES.map((frame, index) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`group relative rounded-2xl border border-champagne/40 bg-white p-3.5 pb-5 text-left shadow-[0_18px_48px_rgba(75,35,64,0.1)] transition-all duration-300 hover:rotate-0 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(75,35,64,0.18)] focus:outline-none focus:ring-2 focus:ring-amethyst cursor-pointer ${
                ROTATIONS[index % ROTATIONS.length]
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-porcelain/85 text-amethyst opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-3.5 px-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mauve">
                  {frame.tag}
                </p>
                <p className="mt-1 font-editorial italic text-base text-amethyst leading-snug">
                  {frame.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeFrame && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.tag}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-starlight-deep/92 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl border border-champagne/40 bg-porcelain p-4 sm:p-6 text-ink shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-amethyst text-porcelain hover:bg-amethyst-deep transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-starlight-deep">
              <Image
                src={activeFrame.src}
                alt={activeFrame.alt}
                fill
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mauve">
                  {activeFrame.tag}
                </p>
                <p className="mt-1 font-editorial italic text-lg sm:text-xl text-amethyst">
                  {activeFrame.caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      selectedIndex === 0
                        ? GALLERY_FRAMES.length - 1
                        : selectedIndex - 1
                    )
                  }
                  aria-label="Previous image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-amethyst/25 text-amethyst hover:bg-amethyst hover:text-porcelain transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      selectedIndex === GALLERY_FRAMES.length - 1
                        ? 0
                        : selectedIndex + 1
                    )
                  }
                  aria-label="Next image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-amethyst/25 text-amethyst hover:bg-amethyst hover:text-porcelain transition-colors cursor-pointer"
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
