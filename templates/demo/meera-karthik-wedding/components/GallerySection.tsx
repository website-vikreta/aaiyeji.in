"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { GALLERY_MOMENTS } from "../data/kalyanamData";
import { KolamLotusDivider, SilkWaveTransition } from "./Illustrations";

export default function GallerySection() {
  const [selected, setSelected] = useState<(typeof GALLERY_MOMENTS)[number] | null>(
    null
  );

  return (
    <section id="gallery" className="relative overflow-hidden">
      <SilkWaveTransition
        topColor="#114728"
        bottomColor="#FFF9EE"
        zariColor="#F59E0B"
      />

      <div className="surface-ivory-kolam text-[#2C100B] py-20 sm:py-28 px-5 sm:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] font-bold text-[#B91C1C] mb-3">
              Moments &amp; Moods · स्मृति चित्र
            </p>
            <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight leading-none">
              Silk, Turmeric &amp;{" "}
              <span className="italic font-semibold text-[#EA580C]">
                Sacred Light
              </span>
            </h2>
            <KolamLotusDivider color="#D97706" accent="#B91C1C" className="mt-6" />
          </div>

          {/* Flowing Asymmetric Photo Tapestry — NO CARDS */}
          <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12 items-center">
            {GALLERY_MOMENTS.map((moment, idx) => {
              const spanClass =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                  ? "md:col-span-5 md:mt-12"
                  : idx === 2
                  ? "md:col-span-4"
                  : idx === 3
                  ? "md:col-span-4 md:-mt-8"
                  : "md:col-span-4 md:mt-6";

              const frameClass =
                moment.frame === "arch"
                  ? "temple-arch-frame"
                  : moment.frame === "oval"
                  ? "rounded-[44%_44%_18%_18%/36%_36%_18%_18%]"
                  : "rounded-[2.5rem]";

              return (
                <figure key={moment.src} className={`${spanClass} group`}>
                  <button
                    type="button"
                    onClick={() => setSelected(moment)}
                    className="w-full text-left cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`relative h-72 sm:h-80 w-full overflow-hidden ${frameClass} shadow-[0_20px_50px_rgba(127,29,29,0.18)] ring-2 ring-[#D97706]/35 group-hover:ring-[#B91C1C] transition-all duration-500`}
                    >
                      <Image
                        src={moment.src}
                        alt={moment.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <figcaption className="mt-4 flex items-baseline justify-between gap-3 px-1">
                      <span className="font-display font-bold text-xl sm:text-2xl text-[#2C100B] group-hover:text-[#B91C1C] transition-colors">
                        {moment.caption}
                      </span>
                      <span className="font-editorial italic text-base text-[#EA580C]">
                        {moment.sub}
                      </span>
                    </figcaption>
                  </button>
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Overlay */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#2C100B]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo"
              className="absolute -top-12 right-0 text-[#FFF9EE] hover:text-[#FACC15] p-2 cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>
            <div className="relative w-full h-[76vh]">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="100vw"
                className="object-contain rounded-3xl shadow-2xl"
              />
            </div>
            <p className="mt-4 font-display font-bold text-2xl text-[#FDE047]">
              {selected.caption}
            </p>
            <p className="font-editorial italic text-lg text-[#FEF3C7]">
              {selected.sub}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
