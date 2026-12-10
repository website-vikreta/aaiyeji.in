"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { GalleryVignette, WEDDING_DATA } from "@/data/weddingData";
import {
  BrideVignetteArt,
  GroomVignetteArt,
  HeroGardenBackdrop,
  MoonlitGardenArtwork,
  OrnamentalDivider,
} from "@/components/RomanticArtworks";

function renderGalleryArt(key: GalleryVignette["artKey"], large = false) {
  const cls = large
    ? "w-full max-h-[65vh] object-contain"
    : "aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105";
  if (key === "courtyard") return <HeroGardenBackdrop className={cls} />;
  if (key === "bride") return <BrideVignetteArt className={cls} />;
  if (key === "groom") return <GroomVignetteArt className={cls} />;
  return <MoonlitGardenArtwork className={cls} />;
}

export function GallerySection() {
  const [selected, setSelected] = useState<GalleryVignette | null>(null);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#102D25] py-20 text-[#F1E8D9] md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-sans-editorial text-xs font-semibold uppercase tracking-[0.28em] text-[#C5A36A]">
            Chapter IV · Visual Storybook
          </p>
          <h2
            className="font-serif-display mt-3 font-medium text-[#F1E8D9]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            Illustrated Vignettes
          </h2>
          <p className="font-sans-editorial mx-auto mt-3 max-w-lg text-sm text-[#F1E8D9]/75 sm:text-base">
            A curated folio of wedding artwork inspired by twilight gardens,
            brass lantern light, and Maharashtrian grace.
          </p>
          <OrnamentalDivider light />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {WEDDING_DATA.gallery.map((item) => {
            const colSpan =
              item.span === "tall" || item.span === "wide"
                ? "md:col-span-7"
                : "md:col-span-5";

            return (
              <figure
                key={item.id}
                onClick={() => setSelected(item)}
                className={`${colSpan} group relative cursor-pointer overflow-hidden rounded-2xl border border-[#C5A36A]/30 bg-[#24162D]/30 shadow-xl transition-colors hover:border-[#C5A36A]/70`}
              >
                <div className="overflow-hidden bg-[#0E241D]">
                  {renderGalleryArt(item.artKey)}
                </div>

                <figcaption className="flex items-baseline justify-between gap-4 border-t border-[#C5A36A]/20 bg-[#102D25]/90 px-5 py-4">
                  <span className="font-serif-display text-xl text-[#F1E8D9]">
                    {item.title}
                  </span>
                  <span className="font-sans-editorial text-xs text-[#C5A36A]/90">
                    {item.subtitle}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091C17]/90 p-5 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#C5A36A]/45 bg-[#102D25] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close vignette preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A36A]/40 bg-[#24162D]/80 text-[#F1E8D9] transition-colors hover:border-[#C5A36A] hover:text-[#C5A36A]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-[#0B201A] p-4 sm:p-6">
              {renderGalleryArt(selected.artKey, true)}
            </div>

            <div className="border-t border-[#C5A36A]/25 px-6 py-5">
              <p className="font-sans-editorial text-xs uppercase tracking-[0.22em] text-[#C5A36A]">
                {selected.subtitle}
              </p>
              <h3 className="font-serif-display mt-1 text-2xl text-[#F1E8D9]">
                {selected.title}
              </h3>
              <p className="font-sans-editorial mt-2 text-sm text-[#F1E8D9]/80">
                {selected.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
