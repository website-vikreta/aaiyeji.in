import React from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Flame, Flower2, Music, Sparkles, Sun } from 'lucide-react';
import { weddingData } from '../config/weddingData';

const EVENT_ICONS = {
  mehendi: Flower2,
  haldi: Sun,
  sangeet: Music,
  wedding: Flame,
  reception: Sparkles,
};

function downloadIcs(event) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KritikaRohanWedding//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}-kritika-rohan-2027@wedding`,
    `DTSTART;TZID=Asia/Kolkata:${event.startIso}`,
    `DTEND;TZID=Asia/Kolkata:${event.endIso}`,
    `SUMMARY:${event.title} — ${weddingData.couple.display}`,
    `LOCATION:${event.location}, ${weddingData.venue.name}, ${weddingData.venue.city}`,
    `DESCRIPTION:${event.note}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-kritika-rohan.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function CelebrationsTimelineSection({ reducedMotion = false }) {
  return (
    <section id="celebrations" className="relative bg-[#F6EDE0] overflow-hidden">
      {/* Clean Editorial Chapter Heading above the frame */}
      <div className="max-w-3xl mx-auto px-6 pt-16 pb-10 text-center">
        <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-gold font-semibold">
          Wedding Celebrations
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl text-burgundy font-semibold mt-2">
          The Festivities
        </h2>
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gold/60" />
          <span className="w-1.5 h-1.5 rotate-45 bg-vermilion" />
          <span className="h-px w-10 bg-gold/60" />
        </div>
      </div>

      {/* Sharp Framed Courtyard Composition for the Timeline */}
      <div className="relative w-full py-16 sm:py-24 overflow-hidden">
        <img
          src="/assets/umbrella/04_event_schedule_frame.webp"
          alt="Carved wooden pillar with jasmine and red roses framing an open sunlit courtyard wall"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
          <div className="bg-[#F8F1E5]/95 border border-gold/55 px-6 sm:px-10 py-10 sm:py-12 shadow-[0_18px_45px_rgba(58,26,30,0.1)]">
            <ol className="relative border-l border-gold/60 ml-2 sm:ml-4 space-y-8">
              {weddingData.events.map((event, idx) => {
                const Icon = EVENT_ICONS[event.id] || Sparkles;
                return (
                  <motion.li
                    key={event.id}
                    initial={reducedMotion ? false : { opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: idx * 0.05, ease: 'easeOut' }}
                    className="relative pl-7 sm:pl-8"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[14px] top-0.5 w-7 h-7 rounded-full bg-[#F8F1E5] border border-gold flex items-center justify-center text-vermilion"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl sm:text-3xl text-espresso font-semibold">
                        {event.title}
                      </h3>
                      <span className="font-sans text-xs tracking-[0.15em] uppercase text-vermilion font-semibold">
                        {event.date} • {event.time}
                      </span>
                    </div>

                    <p className="font-sans text-xs tracking-[0.14em] uppercase text-leaf font-medium mt-1">
                      {event.location}
                    </p>

                    <p className="font-sans text-sm text-espresso/85 leading-relaxed mt-1.5">
                      {event.note}
                    </p>

                    <button
                      type="button"
                      onClick={() => downloadIcs(event)}
                      className="mt-2.5 inline-flex items-center gap-1.5 font-sans text-[11px] tracking-[0.18em] uppercase text-burgundy hover:text-vermilion underline underline-offset-4 transition-colors"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      Add to Calendar
                    </button>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
