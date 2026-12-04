'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, MapPin, Clock } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { downloadEventIcs } from '../utils/calendar';
import { OrnamentalDivider, StaircaseSpine } from './PalaceOrnament';

export default function WeddingEvents() {
  return (
    <section id="wedding-events" className="relative px-4 sm:px-6 py-8">
      <StaircaseSpine label="The Royal Celebrations" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#C9A45C]">
            Scene III · 9 – 12 October 2026
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl tracking-[0.08em] text-[#F5EAD5]">
            The Wedding Celebrations
          </h2>
          <OrnamentalDivider className="w-48 mx-auto mt-4" />
        </motion.div>

        <div className="space-y-14 sm:space-y-20">
          {WEDDING_DATA.events.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 items-center"
              >
                {/* Illustrated Heritage Arch Vignette */}
                <div
                  className={`md:col-span-6 ${
                    isEven ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <div className="relative p-2.5 bg-[#401313] border border-[#C9A45C]/45 shadow-[0_24px_50px_-16px_rgba(0,0,0,0.75)]">
                    <div className="overflow-hidden aspect-[4/3] relative">
                      <img
                        src={event.illustration}
                        alt={`${event.title} royal palace illustration`}
                        loading="lazy"
                        className="w-full h-full object-cover object-center scale-[1.04] hover:scale-[1.07] transition-transform duration-700"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#291010]/70 to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Event Details */}
                <div
                  className={`md:col-span-6 text-center md:text-left ${
                    isEven ? 'md:order-2' : 'md:order-1 md:text-right'
                  }`}
                >
                  <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#C9A45C]">
                    {event.staircaseLevel}
                  </p>

                  <h3 className="mt-2 font-display text-3xl sm:text-4xl tracking-[0.08em] text-[#F5EAD5]">
                    {event.title}
                  </h3>

                  <p className="mt-1.5 font-serif italic text-lg text-[#E5C994]">
                    {event.date}
                  </p>

                  <div
                    className={`mt-4 space-y-1.5 font-sans text-xs sm:text-sm text-[#D8C5A2] flex flex-col items-center ${
                      isEven ? 'md:items-start' : 'md:items-end'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#C9A45C]" />
                      {event.time}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A45C]" />
                      {event.venue}
                    </span>
                  </div>

                  <p className="mt-4 font-sans text-sm leading-relaxed text-[#D8C5A2]/85 font-light max-w-md mx-auto md:mx-0">
                    {event.description}
                  </p>

                  <p className="mt-3 font-sans text-[11px] tracking-[0.16em] uppercase text-[#C9A45C]/85">
                    Attire: {event.attire}
                  </p>

                  {/* Action Buttons */}
                  <div
                    className={`mt-5 flex flex-wrap gap-3 justify-center ${
                      isEven ? 'md:justify-start' : 'md:justify-end'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => downloadEventIcs(event)}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[#C9A45C]/60 bg-[#401313]/80 text-[#E5C994] hover:bg-[#C9A45C] hover:text-[#291010] font-sans text-[11px] tracking-[0.18em] uppercase transition-colors"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      Add to Calendar
                    </button>

                    <a
                      href={event.mapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[#D8C5A2]/35 text-[#D8C5A2] hover:border-[#C9A45C] hover:text-[#F5EAD5] font-sans text-[11px] tracking-[0.18em] uppercase transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      Google Maps
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
