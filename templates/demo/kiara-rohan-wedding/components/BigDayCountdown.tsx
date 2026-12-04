'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, MapPin } from 'lucide-react';
import { WEDDING_ALBUM_DATA } from '../data/weddingData';
import { downloadCalendarEvent } from '../utils/calendar';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getCountdown(iso: string): CountdownState {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export default function BigDayCountdown() {
  const [time, setTime] = useState<CountdownState | null>(null);

  useEffect(() => {
    setTime(getCountdown(WEDDING_ALBUM_DATA.couple.targetDateIso));
    const t = setInterval(() => {
      setTime(getCountdown(WEDDING_ALBUM_DATA.couple.targetDateIso));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const blocks = time
    ? [
        { label: 'Days', value: String(time.days).padStart(2, '0') },
        { label: 'Hours', value: String(time.hours).padStart(2, '0') },
        { label: 'Minutes', value: String(time.minutes).padStart(2, '0') },
        { label: 'Seconds', value: String(time.seconds).padStart(2, '0') },
      ]
    : [
        { label: 'Days', value: '--' },
        { label: 'Hours', value: '--' },
        { label: 'Minutes', value: '--' },
        { label: 'Seconds', value: '--' },
      ];

  return (
    <section
      id="the-big-day"
      className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden bg-[#304D3C] text-[#F8F1E8]"
    >
      {/* Full-Width Background Photograph with Subtle Forest/Ivory Overlay */}
      <div className="absolute inset-0">
        <img
          src={WEDDING_ALBUM_DATA.bigDay.bgImage}
          alt="Heritage Lake Palace Courtyard in Udaipur"
          loading="lazy"
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-[#304D3C]/70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-[#F5DDE2]">
          The Big Day · {WEDDING_ALBUM_DATA.bigDay.date}
        </p>
        <h2 className="mt-2 font-heading text-4xl sm:text-6xl text-[#F8F1E8]">
          Until We Press Play on Forever
        </h2>

        {time?.isPast ? (
          <p className="mt-8 font-hand text-3xl text-[#F5DDE2]">
            Today is the day in Udaipur!
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-10">
            {blocks.map((b) => (
              <div
                key={b.label}
                className="bg-[#F8F1E8]/10 backdrop-blur-sm border border-[#F5DDE2]/35 py-6 px-3"
              >
                <div className="font-heading text-4xl sm:text-6xl text-[#F8F1E8]">
                  {b.value}
                </div>
                <div className="mt-2 font-sans text-[10px] tracking-[0.26em] uppercase text-[#D8E4D2]">
                  {b.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-8 font-serif italic text-xl text-[#F5DDE2]">
          {WEDDING_ALBUM_DATA.bigDay.venue}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href={WEDDING_ALBUM_DATA.bigDay.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5DDE2] text-[#304D3C] hover:bg-[#F8F1E8] font-sans text-xs tracking-[0.2em] uppercase font-medium transition-colors"
          >
            <MapPin className="w-4 h-4" />
            Google Maps
          </a>

          <button
            type="button"
            onClick={() =>
              downloadCalendarEvent({
                title: 'Kiara Malhotra & Rohan Kapoor — Wedding Ceremony',
                description: 'Two hearts, one forever in Udaipur.',
                location: WEDDING_ALBUM_DATA.bigDay.venue,
                isoStart: WEDDING_ALBUM_DATA.bigDay.isoStart,
                isoEnd: WEDDING_ALBUM_DATA.bigDay.isoEnd,
                filename: 'kiara-rohan-wedding',
              })
            }
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#F5DDE2]/60 text-[#F8F1E8] hover:bg-[#F8F1E8]/15 font-sans text-xs tracking-[0.2em] uppercase transition-colors"
          >
            <CalendarPlus className="w-4 h-4" />
            Add to Calendar
          </button>
        </div>
      </motion.div>
    </section>
  );
}
