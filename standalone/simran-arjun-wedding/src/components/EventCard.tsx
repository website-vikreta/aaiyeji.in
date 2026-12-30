'use client';

import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import {
  createIcsContent,
  downloadIcsFile,
  EventItem,
  Lang,
  weddingConfig,
} from '@/data/wedding';

interface EventCardProps {
  event: EventItem;
  lang: Lang;
  labels: {
    dressCodePrefix: string;
    addToCalendar: string;
    directions: string;
  };
}

export default function EventCard({ event, lang, labels }: EventCardProps) {
  return (
    <article className="rounded-3xl border border-gold/55 bg-cream/75 backdrop-blur-md p-6 shadow-md transition-transform duration-500 hover:-translate-y-1 flex flex-col items-center text-center">
      <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border border-gold/65 bg-cream/50 p-1 mb-5">
        <img
          src={event.vignette}
          alt={event.name}
          loading="lazy"
          width={240}
          height={240}
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      <h3
        className={`text-2xl sm:text-3xl font-semibold text-maroon leading-tight ${
          lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
        }`}
      >
        {event.name}
      </h3>

      <p
        className={`mt-2.5 text-xs sm:text-sm text-maroon/90 inline-flex items-center gap-1.5 justify-center ${
          lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans'
        }`}
      >
        <Calendar className="w-3.5 h-3.5 text-rani shrink-0" />
        <span>{event.dateTime}</span>
      </p>

      <p
        className={`mt-1 text-xs text-emerald inline-flex items-center gap-1.5 justify-center ${
          lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans'
        }`}
      >
        <MapPin className="w-3.5 h-3.5 shrink-0" />
        <span>{event.venue}</span>
      </p>

      <div className="mt-4 flex flex-col items-center gap-2">
        <span
          className={`text-xs text-magenta ${
            lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans uppercase tracking-[0.14em]'
          }`}
        >
          {labels.dressCodePrefix}: {event.dressCode}
        </span>
        <div className="flex items-center gap-1.5">
          {event.colors.map((c) => (
            <span
              key={c}
              className="w-4 h-4 rounded-full border border-gold/60"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 w-full pt-3 border-t border-gold/30">
        <button
          type="button"
          onClick={() => downloadIcsFile(`${event.id}.ics`, createIcsContent([event]))}
          className="px-4 py-1.5 rounded-full bg-rani text-cream text-xs hover:bg-magenta transition-colors"
        >
          {labels.addToCalendar}
        </button>
        <a
          href={weddingConfig.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-1.5 rounded-full border border-emerald text-emerald text-xs hover:bg-emerald hover:text-cream transition-colors"
        >
          {labels.directions}
        </a>
      </div>
    </article>
  );
}
