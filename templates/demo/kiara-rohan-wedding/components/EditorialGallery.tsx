'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { WEDDING_ALBUM_DATA } from '../data/weddingData';

export default function EditorialGallery() {
  const photos = WEDDING_ALBUM_DATA.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, photos.length]);

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#F8F1E8]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="text-center mb-14"
        >
          <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#783F52]">
            35mm Film Archive
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-5xl text-[#304D3C]">
            The Gallery
          </h2>
          <p className="mt-2 font-hand text-2xl text-[#783F52]">
            Click any frame to view full-screen
          </p>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: idx * 0.05 }}
              className={`group text-left bg-[#D8E4D2]/40 border border-[#A9B99C]/45 p-3 hover:border-[#783F52]/60 transition-colors ${
                photo.span === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex justify-between font-sans text-[9px] tracking-[0.22em] text-[#304D3C]/70 mb-2">
                <span>{photo.filmFrame}</span>
                <span>EXPAND</span>
              </div>
              <div
                className={`overflow-hidden bg-[#F8F1E8] ${
                  photo.span === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="mt-2.5 font-hand text-xl text-[#783F52]">{photo.caption}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#304D3C]/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center bg-[#F8F1E8]/15 text-[#F8F1E8] hover:bg-[#F8F1E8]/25"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous photo"
              className="absolute left-4 w-10 h-10 flex items-center justify-center bg-[#F8F1E8]/15 text-[#F8F1E8] hover:bg-[#F8F1E8]/25"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full bg-[#F8F1E8] p-3 sm:p-4 shadow-2xl"
            >
              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                className="w-full max-h-[72vh] object-contain bg-[#304D3C]/10"
              />
              <div className="mt-3 flex items-center justify-between px-1">
                <p className="font-hand text-2xl text-[#783F52]">
                  {photos[activeIndex].caption}
                </p>
                <span className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#304D3C]/70">
                  {photos[activeIndex].filmFrame}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % photos.length);
              }}
              aria-label="Next photo"
              className="absolute right-4 w-10 h-10 flex items-center justify-center bg-[#F8F1E8]/15 text-[#F8F1E8] hover:bg-[#F8F1E8]/25"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
