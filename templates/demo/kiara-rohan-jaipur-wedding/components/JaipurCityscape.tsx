'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EXPEDITION_DATA } from '../data/weddingData';

export default function JaipurCityscape() {
  const { eyebrow, heading, copy, highlights } = EXPEDITION_DATA.citySection;

  return (
    <section id="jaipur-city" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#FFF5ED] block-print-bg">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#A76B78]">
              {eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl text-[#354B3A] leading-tight">
              {heading}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#354B3A]/85 leading-relaxed">
              {copy}
            </p>

            <div className="pt-4 space-y-4 border-t border-[#C5A36A]/40">
              {highlights.map((h) => (
                <div key={h.title} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#A76B78] mt-2 shrink-0" />
                  <div>
                    <h3 className="font-heading text-xl text-[#354B3A]">{h.title}</h3>
                    <p className="font-sans text-xs sm:text-sm text-[#71866A]">{h.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Animated Architectural Jharokha & Skyline Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-6 grid grid-cols-12 gap-4 items-end"
          >
            <div className="col-span-7 bg-[#F4D9DC]/50 p-3 border border-[#C5A36A]/50">
              <img
                src="/invite/kiara-rohan-jaipur-wedding/images/jaipur-jharokha.jpg"
                alt="Jaipur sandstone jharokha window"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            <div className="col-span-5 bg-[#B8C9A8]/45 p-3 border border-[#71866A]/45">
              <img
                src="/invite/kiara-rohan-jaipur-wedding/images/venue-palace.jpg"
                alt="Jaipur pink courtyard architecture"
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
              <p className="mt-2 font-hand text-lg text-[#354B3A] text-center">
                Pink Sandstone &amp; Heritage Arches
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
