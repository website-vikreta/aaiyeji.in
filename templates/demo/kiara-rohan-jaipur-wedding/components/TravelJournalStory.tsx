'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { EXPEDITION_DATA } from '../data/weddingData';

export default function TravelJournalStory() {
  return (
    <section
      id="travel-journal"
      className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#FFF5ED] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Asymmetric Journal Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl mb-14 sm:mb-20"
        >
          <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#A76B78]">
            The Travel Journal
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#354B3A]">
            Pages Before Jaipur
          </h2>
          <p className="mt-3 font-hand text-2xl text-[#71866A]">
            Torn snapshots, train tickets, and notes scribbled in margins.
          </p>
        </motion.div>

        {/* Scrapbook Asymmetric Pages */}
        <div className="space-y-16 sm:space-y-24">
          {EXPEDITION_DATA.journalMemories.map((mem, idx) => {
            const isOdd = idx % 2 === 1;
            return (
              <motion.article
                key={mem.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Tilted Scrapbook Photo with Torn Paper Edge */}
                <div
                  className={`lg:col-span-7 ${
                    isOdd ? 'lg:order-2 lg:translate-x-4' : 'lg:order-1 lg:-translate-x-4'
                  }`}
                >
                  <div
                    className={`relative bg-[#F4D9DC]/65 p-4 sm:p-5 shadow-md torn-paper ${mem.rotation}`}
                  >
                    <div className="flex items-center justify-between font-sans text-[10px] tracking-[0.22em] uppercase text-[#A76B78] mb-2.5">
                      <span>{mem.stamp}</span>
                      <span>{mem.date}</span>
                    </div>
                    <div className="overflow-hidden aspect-[16/10] bg-[#FFF5ED]">
                      <img
                        src={mem.image}
                        alt={mem.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Handwritten Margin Note */}
                <div
                  className={`lg:col-span-5 ${
                    isOdd ? 'lg:order-1 lg:text-right' : 'lg:order-2 lg:text-left'
                  } space-y-3`}
                >
                  <span className="inline-flex items-center gap-1.5 font-sans text-[11px] tracking-[0.22em] uppercase text-[#71866A]">
                    <MapPin className="w-3.5 h-3.5 text-[#A76B78]" />
                    {mem.location}
                  </span>
                  <h3 className="font-heading text-3xl sm:text-4xl text-[#354B3A]">
                    {mem.title}
                  </h3>
                  <p className="font-hand text-2xl sm:text-[1.7rem] leading-snug text-[#A76B78]">
                    {mem.note}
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
