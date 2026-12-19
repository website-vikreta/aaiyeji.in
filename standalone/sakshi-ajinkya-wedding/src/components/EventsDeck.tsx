import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import {
  WEDDING_DATA,
  buildGoogleCalendarUrl,
  type Language,
} from '../data/weddingData';
import { EASE_SILK } from '../lib/motion';

interface EventsDeckProps {
  lang: Language;
}

/**
 * Celebrations section using the exact reusable `wedding_event_blank_frame.webp`
 * asset across Haldi, Sangeet, and Shubh Vivah — preserving its blush-pink
 * interior, single antique-gold border, built-in Damru, and bottom florals.
 * All event text is rendered as live HTML centered cleanly in the blank safe area.
 */
export function EventsDeck({ lang }: EventsDeckProps) {
  const events = WEDDING_DATA.events.items;
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      aria-label="Wedding Celebrations"
      className="relative px-3.5 py-12 text-center sm:px-5"
    >
      {/* Subtle Section Eyebrow */}
      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: EASE_SILK }}
        className="mx-auto mb-8 flex max-w-[380px] flex-col items-center"
      >
        <span className="text-[10.5px] font-medium tracking-[0.28em] text-[#B99A62] uppercase">
          {WEDDING_DATA.events.eyebrow[lang]}
        </span>
      </motion.div>

      {/* Three Vertically Stacked Event Cards Sharing `wedding_event_blank_frame.webp` */}
      <div className="mx-auto flex w-full max-w-[392px] flex-col items-center gap-10">
        {events.map((event) => (
          <motion.article
            key={event.id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.6, ease: EASE_SILK }}
            className="relative aspect-[2/3] w-full will-change-transform"
          >
            {/* Exact Provided Blank Frame Asset (object-contain, original 2:3 ratio) */}
            <img
              src={WEDDING_DATA.illustrations.celebrationMaster}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full object-contain"
            />

            {/* Live HTML Event Details Centered Strictly Inside the Blank Central Area */}
            <div className="absolute inset-x-[13%] top-[25%] bottom-[19%] z-10 flex flex-col items-center justify-center px-2 text-center">
              {/* Event Title — Cormorant Garamond Deep Royal Blue */}
              <h3 className="font-display text-[32px] font-medium leading-tight tracking-[0.04em] text-[#143A6B] uppercase sm:text-[36px]">
                {event.title[lang]}
              </h3>

              {/* Small Antique-Gold Decorative Separator */}
              <div className="my-4 flex items-center gap-2.5" aria-hidden="true">
                <span className="h-[1px] w-10 bg-[#B99A62]/70" />
                <span className="h-1.5 w-1.5 rotate-45 border border-[#B99A62]" />
                <span className="h-[1px] w-10 bg-[#B99A62]/70" />
              </div>

              {/* Date — Deep Royal Blue */}
              <p className="text-[14px] font-medium tracking-[0.02em] text-[#143A6B] sm:text-[15px]">
                {event.date[lang]}
              </p>

              {/* Time with Antique-Gold Icon */}
              <p className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.12em] text-[#143A6B] uppercase sm:text-[13.5px]">
                <Clock className="h-3.5 w-3.5 text-[#B99A62]" strokeWidth={1.9} />
                <span>{event.time[lang]}</span>
              </p>

              {/* Subtle Hairline Divider */}
              <span
                aria-hidden="true"
                className="my-4 h-[1px] w-9 bg-[#B99A62]/45"
              />

              {/* Venue Name & Full Address */}
              <div className="flex max-w-[235px] flex-col items-center">
                <MapPin
                  className="mb-1.5 h-3.5 w-3.5 text-[#B99A62]"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <p className="text-[13px] font-semibold leading-snug text-[#143A6B] sm:text-[13.5px]">
                  {event.venueNameDisplay[lang]}
                </p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[#143A6B]/80 sm:text-[12px]">
                  {event.venueAddressDisplay[lang]}
                </p>
              </div>

              {/* Add to Calendar Button */}
              <a
                href={buildGoogleCalendarUrl(event, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full border-[1.25px] border-[#B99A62] bg-transparent px-5 py-2.5 text-[10px] font-semibold tracking-[0.16em] text-[#143A6B] uppercase transition-all duration-200 hover:border-[#143A6B] hover:bg-[#143A6B] hover:text-white active:scale-[0.97] active:border-[#143A6B] active:bg-[#143A6B] active:text-white sm:text-[10.5px]"
              >
                <Calendar
                  className="h-3.5 w-3.5 text-[#B99A62] transition-colors duration-200 group-hover:text-white group-active:text-white"
                  strokeWidth={1.9}
                />
                <span>{WEDDING_DATA.events.addToCalendar[lang]}</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
