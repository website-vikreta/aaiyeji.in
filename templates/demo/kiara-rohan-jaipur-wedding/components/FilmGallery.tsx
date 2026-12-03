'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Film } from 'lucide-react';
import { EXPEDITION_DATA } from '../data/weddingData';

export default function FilmGallery() {
  const stills = EXPEDITION_DATA.filmGallery;
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (active === null) return;
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((i) => (i === null ? null : (i + 1) % stills.length));
      if (e.key === 'ArrowLeft')
        setActive((i) => (i === null ? null : (i - 1 + stills.length) % stills.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, stills.length]);

  return (
    <section id="film-gallery" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#354B3A] text-[#FFF5ED] film-grain">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.3em] uppercase text-[#F4D9DC]">
              <Film className="w-3.5 h-3.5" />
              A Film From Jaipur
            </p>
            <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#FFF5ED]">
              35mm Contact Sheet
            </h2>
          </div>
          <p className="font-hand text-2xl text-[#B8C9A8]">
            Click any still to inspect full-frame
          </p>
        </div>

        {/* Asymmetric Film Contact Sheet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
          {stills.map((still, idx) => {
            const colSpan =
              still.size === 'wide'
                ? 'lg:col-span-6'
                : still.size === 'tall'
                ? 'lg:col-span-3'
                : 'lg:col-span-3';
            const aspect =
              still.size === 'wide'
                ? 'aspect-[16/10]'
                : still.size === 'tall'
                ? 'aspect-[3/4]'
                : 'aspect-square';

            return (
              <motion.button
                key={still.id}
                type="button"
                onClick={() => setActive(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: idx * 0.05 }}
                className={`${colSpan} group text-left bg-[#28392C] p-3 border border-[#B8C9A8]/30 hover:border-[#F4D9DC] transition-colors`}
              >
                <div className="flex justify-between font-sans text-[9px] tracking-[0.22em] text-[#B8C9A8] mb-2">
                  <span>REEL 0{idx + 1}</span>
                  <span>[{still.timecode}]</span>
                </div>
                <div className={`overflow-hidden ${aspect}`}>
                  <img
                    src={still.src}
                    alt={still.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 font-serif italic text-base text-[#F4D9DC]">
                  {still.subtitle}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 bg-[#1B271E]/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#FFF5ED]/15 text-[#FFF5ED] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActive((active - 1 + stills.length) % stills.length);
              }}
              aria-label="Previous still"
              className="absolute left-4 w-10 h-10 rounded-full bg-[#FFF5ED]/15 text-[#FFF5ED] flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full bg-[#28392C] p-4 border border-[#B8C9A8]/40"
            >
              <img
                src={stills[active].src}
                alt={stills[active].alt}
                className="w-full max-h-[72vh] object-contain"
              />
              <p className="mt-3 text-center font-serif italic text-xl text-[#F4D9DC]">
                {stills[active].subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActive((active + 1) % stills.length);
              }}
              aria-label="Next still"
              className="absolute right-4 w-10 h-10 rounded-full bg-[#FFF5ED]/15 text-[#FFF5ED] flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
