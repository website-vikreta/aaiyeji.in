'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CalendarPlus, Clock } from 'lucide-react';
import { WEDDING_ALBUM_DATA } from '../data/weddingData';
import { downloadCalendarEvent } from '../utils/calendar';

export default function MotionPictureEvents() {
  return (
    <section
      id="motion-picture"
      className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#F5DDE2]/45 border-y border-[#783F52]/15"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="text-center mb-14"
        >
          <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#783F52]">
            The Motion Picture · Udaipur Premiere
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-5xl text-[#304D3C]">
            The Wedding Celebrations
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {WEDDING_ALBUM_DATA.events.map((ev, idx) => {
            const isDark = ev.paletteBg === '#783F52' || ev.paletteBg === '#304D3C';
            const textPrimary = isDark ? 'text-[#F8F1E8]' : 'text-[#304D3C]';
            const textMuted = isDark ? 'text-[#F5DDE2]/90' : 'text-[#783F52]';

            return (
              <motion.article
                key={ev.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                style={{ backgroundColor: ev.paletteBg }}
                className={`p-5 border border-[#304D3C]/15 shadow-sm flex flex-col justify-between ${textPrimary}`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-sans tracking-[0.26em] uppercase mb-3 opacity-80">
                    <span>{ev.sceneNo}</span>
                    <span>{ev.date}</span>
                  </div>

                  <div className="aspect-[4/3] overflow-hidden mb-5 bg-[#F8F1E8]">
                    <img
                      src={ev.image}
                      alt={ev.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <p className={`font-hand text-xl ${textMuted}`}>{ev.tagline}</p>
                  <h3 className="font-heading text-3xl mt-0.5">{ev.name}</h3>

                  <div className="mt-4 space-y-1.5 font-sans text-xs opacity-90">
                    <p className="inline-flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" />
                      {ev.time}
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-medium">{ev.venue}</strong> — {ev.address}
                      </span>
                    </p>
                  </div>

                  <p className="mt-3 font-sans text-xs leading-relaxed opacity-85">
                    {ev.description}
                  </p>

                  <p className="mt-3 font-sans text-[11px] tracking-[0.14em] uppercase opacity-80">
                    Dress Code: {ev.dressCode}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-current/15 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      downloadCalendarEvent({
                        title: `Kiara & Rohan — ${ev.name}`,
                        description: `${ev.description} Dress Code: ${ev.dressCode}`,
                        location: `${ev.venue}, ${ev.address}`,
                        isoStart: ev.isoStart,
                        isoEnd: ev.isoEnd,
                        filename: `kiara-rohan-${ev.id}`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-current/35 font-sans text-[10px] tracking-[0.18em] uppercase hover:opacity-80 transition-opacity"
                  >
                    <CalendarPlus className="w-3 h-3" />
                    Add to Calendar
                  </button>

                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-current/35 font-sans text-[10px] tracking-[0.18em] uppercase hover:opacity-80 transition-opacity"
                  >
                    <MapPin className="w-3 h-3" />
                    Map
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
