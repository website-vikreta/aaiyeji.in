import React from 'react';
import { weddingData } from '../data/weddingData';

export default function CoupleStory() {
  return (
    <section
      id="story"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-ivory overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Illustrated Palace Balcony inside a Mughal Arch */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="relative p-3 sm:p-4 border border-gold/60 bg-parchment/35 shadow-[0_20px_50px_rgba(59,16,28,0.14)] mughal-arch-mask">
              <div className="overflow-hidden mughal-arch-mask border border-gold/40 bg-wine/10">
                <img
                  src="/assets/royal-couple-jharokha.webp"
                  alt="Kavita and Aarav embracing inside an illustrated Rajasthani jharokha palace balcony"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Decorative botanical sprig overlapping corner */}
            <img
              src="/assets/royal-lotus-botanical.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-10 -right-8 w-36 sm:w-44 opacity-85 mix-blend-multiply"
            />
          </div>
        </div>

        {/* Poetic Story Copy */}
        <div className="lg:col-span-6 space-y-7">
          <div>
            <p className="font-editorial text-[11px] tracking-[0.3em] uppercase text-gold mb-3">
              The Couple Story
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-wine font-semibold leading-tight">
              {weddingData.couple.displayNames}
            </h2>
            <blockquote className="mt-4 font-display italic text-2xl sm:text-3xl text-burgundy leading-snug border-l-2 border-gold/70 pl-5">
              “{weddingData.story.epigraph}”
            </blockquote>
          </div>

          <div className="space-y-6 pt-2">
            {weddingData.story.chapters.map((chapter) => (
              <div key={chapter.label} className="space-y-1.5">
                <h3 className="font-editorial text-xs tracking-[0.22em] uppercase text-olive">
                  {chapter.label}
                </h3>
                <p className="font-body text-base text-wine/85 leading-relaxed">
                  {chapter.text}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex items-center gap-4">
            <span className="h-px w-12 bg-gold/60" />
            <span className="font-script text-3xl text-burgundy">
              {weddingData.couple.monogram}
            </span>
            <span className="h-px flex-1 bg-gold/30" />
          </div>
        </div>
      </div>
    </section>
  );
}
