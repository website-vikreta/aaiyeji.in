import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export default function WeddingEvents() {
  return (
    <section
      id="events"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-parchment/45 border-y border-gold/30 overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-editorial text-[11px] tracking-[0.3em] uppercase text-gold mb-2">
            The Royal Wedding Diary
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-wine font-semibold">
            Two Days of Sacred Revelry
          </h2>
          <p className="mt-3 font-body text-sm sm:text-base text-olive">
            A chronicle of ceremonies set across the courtyards, terraces, and candlelit halls of Jaipur.
          </p>
        </div>

        {/* Open Royal Diary Spread */}
        <div className="relative bg-ivory border border-gold/60 shadow-[0_24px_60px_rgba(59,16,28,0.12)]">
          {/* Subtle spine line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-8 left-1/2 w-px bg-gradient-to-b from-transparent via-gold/55 to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {weddingData.eventsByDay.map((day, dayIndex) => (
              <div
                key={day.date}
                className={`p-7 sm:p-11 ${
                  dayIndex === 0 ? 'border-b lg:border-b-0 border-gold/35' : ''
                }`}
              >
                <div className="flex items-baseline justify-between border-b border-gold/45 pb-4 mb-8">
                  <div>
                    <span className="font-editorial text-[10px] tracking-[0.3em] uppercase text-gold block">
                      {day.dayNumber}
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl text-wine font-semibold mt-1">
                      {day.date}
                    </h3>
                  </div>
                  <span className="font-script text-2xl sm:text-3xl text-burgundy">
                    Folio {dayIndex + 1}
                  </span>
                </div>

                <p className="font-display italic text-lg text-olive mb-8">
                  {day.subtitle}
                </p>

                <ol className="space-y-8">
                  {day.events.map((event) => (
                    <li
                      key={event.id}
                      className="relative pl-6 border-l border-gold/60"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rotate-45 bg-burgundy border border-gold"
                      />

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-2xl text-wine font-semibold">
                          {event.title}
                        </h4>
                        <span className="inline-flex items-center gap-1.5 font-editorial text-xs tracking-[0.18em] uppercase text-burgundy">
                          <Clock className="w-3.5 h-3.5 text-gold" />
                          {event.time}
                        </span>
                      </div>

                      <p className="mt-1.5 inline-flex items-center gap-1.5 font-body text-xs text-olive">
                        <MapPin className="w-3.5 h-3.5 text-gold" />
                        {event.venue}
                      </p>

                      <p className="mt-2 font-body text-sm text-wine/85 leading-relaxed">
                        {event.note}
                      </p>

                      <p className="mt-2 font-editorial text-[10px] tracking-[0.18em] uppercase text-gold">
                        Attire: {event.attire}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
