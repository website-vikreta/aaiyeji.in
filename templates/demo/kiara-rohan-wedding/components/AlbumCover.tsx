'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Disc3 } from 'lucide-react';
import { WEDDING_ALBUM_DATA } from '../data/weddingData';

interface AlbumCoverProps {
  isOpen: boolean;
  onOpen: () => void;
}

export default function AlbumCover({ isOpen, onOpen }: AlbumCoverProps) {
  return (
    <section
      id="album-cover"
      className="relative min-h-screen w-full album-wash film-grain flex items-center justify-center px-4 sm:px-8 py-12 overflow-hidden"
    >
      {/* Subtle floating blush & sage botanical circles */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#F5DDE2]/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#D8E4D2]/60 blur-3xl" />

      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Limited-Edition Album Sleeve + Peeking Vinyl */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex justify-center"
        >
          <div className="relative w-[270px] sm:w-[340px] aspect-square">
            {/* Peeking Animated Vinyl Disc */}
            <motion.div
              animate={{
                x: isOpen ? 58 : 34,
                rotate: isOpen ? 360 : 0,
              }}
              transition={{
                x: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                rotate: { duration: 14, repeat: Infinity, ease: 'linear' },
              }}
              className="absolute inset-y-2 right-0 w-[92%] aspect-square rounded-full vinyl-grooves shadow-2xl flex items-center justify-center"
            >
              <div className="w-[26%] h-[26%] rounded-full bg-[#F5DDE2] border-2 border-[#783F52]/40 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#304D3C]" />
              </div>
            </motion.div>

            {/* Album Sleeve Cover */}
            <div className="relative z-10 w-full h-full bg-[#F8F1E8] p-3 shadow-[0_24px_60px_-18px_rgba(48,77,60,0.28)] border border-[#A9B99C]/40">
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={WEDDING_ALBUM_DATA.albumCover.coverImage}
                  alt="Blush roses and sage eucalyptus wedding bouquet"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#304D3C]/55 via-transparent to-[#F5DDE2]/20" />
                <div className="absolute bottom-4 left-4 right-4 text-[#F8F1E8]">
                  <p className="font-sans text-[9px] tracking-[0.26em] uppercase opacity-90">
                    {WEDDING_ALBUM_DATA.albumCover.edition}
                  </p>
                  <p className="font-heading italic text-lg mt-0.5">
                    {WEDDING_ALBUM_DATA.couple.brideFirst} &amp; {WEDDING_ALBUM_DATA.couple.groomFirst}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Editorial Typography & Open CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D8E4D2]/75 text-[#304D3C] font-sans text-[10px] tracking-[0.26em] uppercase mb-5">
            <Disc3 className="w-3.5 h-3.5 text-[#783F52]" />
            <span>{WEDDING_ALBUM_DATA.albumCover.title}</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl leading-[1.08] text-[#304D3C] tracking-[-0.01em]">
            {WEDDING_ALBUM_DATA.couple.bride}
            <span className="block font-serif italic text-2xl sm:text-3xl text-[#783F52] my-1.5">
              &amp;
            </span>
            {WEDDING_ALBUM_DATA.couple.groom}
          </h1>

          <p className="mt-5 font-hand text-2xl sm:text-[1.7rem] text-[#783F52]">
            “{WEDDING_ALBUM_DATA.albumCover.subtitle}”
          </p>

          <p className="mt-4 font-sans text-xs sm:text-sm tracking-[0.24em] uppercase text-[#304D3C]/80">
            {WEDDING_ALBUM_DATA.couple.weddingDate} · {WEDDING_ALBUM_DATA.couple.city}
          </p>

          <div className="mt-8">
            {!isOpen ? (
              <button
                type="button"
                onClick={onOpen}
                className="px-8 py-3.5 bg-[#783F52] text-[#F8F1E8] hover:bg-[#304D3C] font-sans text-xs tracking-[0.24em] uppercase font-medium transition-colors duration-300 shadow-md"
              >
                {WEDDING_ALBUM_DATA.albumCover.ctaLabel}
              </button>
            ) : (
              <a
                href="#press-play"
                className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.24em] uppercase text-[#783F52] hover:text-[#304D3C] transition-colors"
              >
                <span>Side A Ready · Scroll to Listen</span>
                <span>↓</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
