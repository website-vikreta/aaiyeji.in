'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_ALBUM_DATA } from '../data/weddingData';

export default function SideAStory() {
  return (
    <section id="side-a-story" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#F8F1E8]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="text-center mb-14"
        >
          <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#783F52]">
            Side A · Tracklist
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-5xl text-[#304D3C]">
            Our Story
          </h2>
          <p className="mt-2 font-hand text-2xl text-[#783F52]">
            Five tracks from our favourite years together
          </p>
        </motion.div>

        <div className="space-y-12 sm:space-y-16">
          {WEDDING_ALBUM_DATA.sideAStory.map((track, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                {/* 35mm Film Strip Frame */}
                <div className={`md:col-span-5 ${reversed ? 'md:order-2' : 'md:order-1'}`}>
                  <div className="bg-[#304D3C] p-3 shadow-md">
                    <div className="flex justify-between text-[9px] font-sans tracking-[0.22em] text-[#D8E4D2]/75 pb-2 px-1">
                      <span>KODAK 400</span>
                      <span>TRACK {track.trackNo}</span>
                    </div>
                    <div className="aspect-[4/3] overflow-hidden bg-[#F8F1E8]">
                      <img
                        src={track.image}
                        alt={track.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="pt-2 px-1 flex justify-between items-center text-[10px] font-sans text-[#F5DDE2]">
                      <span>{track.year}</span>
                      <span>35MM</span>
                    </div>
                  </div>
                </div>

                {/* Story Track Copy */}
                <div
                  className={`md:col-span-7 ${
                    reversed ? 'md:order-1 md:text-right' : 'md:order-2 md:text-left'
                  } text-center`}
                >
                  <span className="font-sans text-xs tracking-[0.28em] uppercase text-[#783F52]">
                    {track.trackNo} — {track.year}
                  </span>
                  <h3 className="mt-2 font-heading text-3xl sm:text-4xl text-[#304D3C]">
                    {track.title}
                  </h3>
                  <p className="mt-2 font-hand text-xl text-[#783F52]">
                    {track.annotation}
                  </p>
                  <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#304D3C]/85 max-w-lg mx-auto md:mx-0">
                    {track.story}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
