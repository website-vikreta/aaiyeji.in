'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { ArchCorner, OrnamentalDivider, StaircaseSpine } from './PalaceOrnament';

export default function CoupleSection() {
  return (
    <section id="couple-section" className="relative px-4 sm:px-6 py-8">
      <StaircaseSpine label="The Royal Couple" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center"
        >
          {/* Royal Couple Staircase Portrait */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[420px] p-3 bg-[#401313] border border-[#C9A45C]/50 shadow-[0_28px_65px_-16px_rgba(0,0,0,0.8)]">
              <div className="overflow-hidden aspect-[3/4] relative">
                <img
                  src="/invite/aarohi-arjun-wedding/images/palace-couple.jpg"
                  alt="Aarohi and Arjun on the royal palace staircase"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#291010]/80 to-transparent pointer-events-none" />
              </div>
              <p className="mt-2.5 text-center font-sans text-[10px] tracking-[0.24em] uppercase text-[#C9A45C]/85">
                {WEDDING_DATA.coupleStory.caption}
              </p>
            </div>
          </div>

          {/* Cinematic Story Reveal */}
          <div className="lg:col-span-6">
            <div className="relative heritage-frame p-7 sm:p-11 text-center lg:text-left">
              <div className="relative border border-[#C9A45C]/35 p-6 sm:p-9">
                <div className="absolute top-2 left-2">
                  <ArchCorner position="tl" />
                </div>
                <div className="absolute top-2 right-2">
                  <ArchCorner position="tr" />
                </div>
                <div className="absolute bottom-2 left-2">
                  <ArchCorner position="bl" />
                </div>
                <div className="absolute bottom-2 right-2">
                  <ArchCorner position="br" />
                </div>

                <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#C9A45C]">
                  Scene IV · The Couple
                </p>

                <h2 className="mt-3 font-display text-3xl sm:text-5xl tracking-[0.08em] text-[#F5EAD5]">
                  {WEDDING_DATA.coupleStory.title}
                </h2>

                <OrnamentalDivider className="w-40 mx-auto lg:mx-0 my-5" />

                <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#E5C994]">
                  “{WEDDING_DATA.coupleStory.quote}”
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
