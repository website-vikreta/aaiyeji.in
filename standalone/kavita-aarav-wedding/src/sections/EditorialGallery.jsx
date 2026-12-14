import React from 'react';
import { weddingData } from '../data/weddingData';

export default function EditorialGallery() {
  const [heroFrame, carriageFrame, textileFrame, lotusFrame] = weddingData.gallery;

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-ivory overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-editorial text-[11px] tracking-[0.3em] uppercase text-gold mb-2">
              Illustrated Folio
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-wine font-semibold">
              Portraits of a Royal Beginning
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-olive max-w-md">
            Heirloom motifs, hand-painted courtyards, and moments curated for {weddingData.couple.displayNames}.
          </p>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Large Left Mughal Arch Frame */}
          <figure className="lg:col-span-7 relative">
            <div className="p-3 sm:p-4 bg-parchment/45 border border-gold/55 shadow-lg">
              <div className="overflow-hidden aspect-[4/5] sm:aspect-[5/4] bg-wine/10">
                <img
                  src={heroFrame.src}
                  alt={heroFrame.alt}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <figcaption className="pt-3 flex items-center justify-between text-xs">
                <span className="font-display italic text-lg text-wine">{heroFrame.caption}</span>
                <span className="font-editorial tracking-[0.2em] uppercase text-gold">
                  {heroFrame.year}
                </span>
              </figcaption>
            </div>
          </figure>

          {/* Right Overlapping Editorial Stack */}
          <div className="lg:col-span-5 space-y-8 lg:pt-12">
            <figure className="p-4 bg-ivory border border-gold/50 shadow-md lg:-ml-12 relative z-10">
              <div className="bg-parchment/35 p-4 flex items-center justify-center">
                <img
                  src={carriageFrame.src}
                  alt={carriageFrame.alt}
                  className="w-full h-auto mix-blend-multiply"
                />
              </div>
              <figcaption className="pt-3 flex items-center justify-between text-xs">
                <span className="font-display italic text-lg text-wine">{carriageFrame.caption}</span>
                <span className="font-editorial tracking-[0.2em] uppercase text-gold">
                  {carriageFrame.year}
                </span>
              </figcaption>
            </figure>

            <div className="grid grid-cols-2 gap-5">
              <figure className="p-3 bg-burgundy text-ivory border border-gold/50 shadow-md">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={textileFrame.src}
                    alt={textileFrame.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="pt-2.5 font-display italic text-sm text-parchment">
                  {textileFrame.caption}
                </figcaption>
              </figure>

              <figure className="p-3 bg-parchment/40 border border-gold/50 shadow-md">
                <div className="aspect-square flex items-center justify-center bg-ivory/70 p-2">
                  <img
                    src={lotusFrame.src}
                    alt={lotusFrame.alt}
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>
                <figcaption className="pt-2.5 font-display italic text-sm text-wine">
                  {lotusFrame.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
