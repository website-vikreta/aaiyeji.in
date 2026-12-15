"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { GalleryPlate, UTSAV_DATA } from "@/data/utsavData";

export function GallerySection() {
  const [selected, setSelected] = useState<GalleryPlate | null>(null);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#064245] py-20 text-[#FFF7EC] md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-sans-body text-xs font-bold uppercase tracking-[0.28em] text-[#EE9B00]">
            Chapter IV · Illustrated Storybook
          </p>
          <h2
            className="font-display mt-3 font-bold text-[#FFF7EC]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            Moments in Watercolour &amp; Sunset
          </h2>
          <p className="font-sans-body mx-auto mt-3 max-w-lg text-sm text-[#FFF7EC]/80 sm:text-base">
            Tap any plate to inspect the Udaipur sunset scenes and character
            illustrations up close.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {UTSAV_DATA.gallery.map((plate) => {
            const spanClass =
              plate.span === "wide" ? "md:col-span-7" : "md:col-span-5";
            return (
              <figure
                key={plate.id}
                onClick={() => setSelected(plate)}
                className={`${spanClass} group cursor-pointer overflow-hidden rounded-3xl border border-[#EE9B00]/40 bg-[#0B6E6E]/35 shadow-2xl transition-colors hover:border-[#EE9B00]`}
              >
                <div className="overflow-hidden">
                  <img
                    src={plate.image}
                    alt={plate.title}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-4 border-t border-[#EE9B00]/25 bg-[#064245]/95 px-5 py-4">
                  <span className="font-display text-xl font-semibold text-[#FFF7EC]">
                    {plate.title}
                  </span>
                  <span className="font-sans-body text-xs font-medium text-[#EE9B00]">
                    {plate.subtitle}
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04282A]/92 p-5 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#EE9B00]/60 bg-[#064245] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#EE9B00]/50 bg-[#1B2347]/85 text-[#FFF7EC] hover:border-[#EE9B00] hover:text-[#EE9B00]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-[#042D30] p-4 sm:p-6">
              <img
                src={selected.image}
                alt={selected.title}
                className="mx-auto max-h-[65vh] w-auto rounded-2xl object-contain"
              />
            </div>

            <div className="border-t border-[#EE9B00]/25 px-6 py-5">
              <p className="font-sans-body text-xs font-bold uppercase tracking-[0.22em] text-[#EE9B00]">
                {selected.subtitle}
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold text-[#FFF7EC]">
                {selected.title}
              </h3>
              <p className="font-sans-body mt-2 text-sm text-[#FFF7EC]/85">
                {selected.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
