"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { INVITE_CONFIG, type Lang } from "@/content/invite.config";
import { Reveal } from "@/components/Reveal";
import { SafeImage } from "@/components/SafeImage";

interface EventsProps {
  lang: Lang;
}

export function Events({ lang }: EventsProps) {
  const prefersReduced = useReducedMotion();
  const copy = INVITE_CONFIG.locales[lang];
  const [dayOne, dayTwo] = copy.events.days;

  const renderDay = (day: typeof dayOne) => (
    <div key={day.id} className="w-full">
      <Reveal>
        <h3 className="mb-5 text-center text-lg font-bold tracking-wide text-puneri-gold">
          {day.dateHeading}
        </h3>
      </Reveal>

      <div className="relative ml-4 border-l border-puneri-gold/40 pl-6">
        {day.items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
              delay: idx * 0.08,
            }}
            className="relative mb-5 last:mb-0"
          >
            {/* Kumkum + gold dot on timeline */}
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-4 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-puneri-gold bg-puneri-kumkum shadow-[0_0_10px_rgba(212,166,74,0.65)]"
            />
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-puneri-gold/25 bg-puneri-surface/60 px-4 py-3.5 backdrop-blur-sm">
              <span className="text-base font-semibold text-puneri-ivory">
                {item.name}
              </span>
              <span className="shrink-0 text-sm font-medium text-puneri-gold">
                {item.time}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      aria-label={copy.events.heading}
      className="relative w-full overflow-hidden bg-puneri-bg px-6 py-16"
    >
      {/* Top Paithani border divider */}
      <div className="mb-8 flex justify-center">
        <SafeImage
          src={INVITE_CONFIG.images.paithaniBorder}
          alt={copy.alts.paithaniBorder}
          width={480}
          height={64}
          sizes="(max-width: 480px) 100vw, 440px"
          loading="lazy"
          className="h-8 w-full rounded object-cover opacity-90"
        />
      </div>

      <Reveal>
        <h2 className="gold-shimmer-text text-center text-3xl font-bold tracking-wide">
          {copy.events.heading}
        </h2>
      </Reveal>

      <div className="mt-10 space-y-10">
        {dayOne && renderDay(dayOne)}

        {/* Couple illustration between the two days */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto flex max-w-[240px] justify-center py-2"
        >
          <div
            aria-hidden="true"
            className="candle-glow pointer-events-none absolute inset-0 rounded-full"
          />
          <SafeImage
            src={INVITE_CONFIG.images.couple}
            alt={copy.alts.couple}
            width={340}
            height={340}
            sizes="240px"
            loading="lazy"
            className="relative h-auto w-full object-contain"
          />
        </motion.div>

        {dayTwo && renderDay(dayTwo)}
      </div>

      {/* Venue summary card */}
      <Reveal className="mt-12">
        <div className="rounded-3xl border border-puneri-gold/30 bg-puneri-surface/60 px-5 py-6 text-center backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-puneri-gold">
            {copy.events.allEventsAt}
          </p>
          <h3 className="mt-2 text-xl font-bold text-puneri-ivory">
            {INVITE_CONFIG.venue.name[lang]}
          </h3>
          <p className="mt-1 text-base text-puneri-muted">
            {INVITE_CONFIG.venue.address[lang]}
          </p>
          <a
            href={INVITE_CONFIG.venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-puneri-gold bg-puneri-purple px-6 py-2.5 text-sm font-semibold text-puneri-ivory transition-colors hover:bg-puneri-gold hover:text-puneri-bgDeep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puneri-gold"
          >
            <MapPin className="h-4 w-4 text-puneri-marigold" />
            <span>{copy.events.viewLocation}</span>
          </a>
        </div>
      </Reveal>

      {/* Bottom Paithani border divider */}
      <div className="mt-10 flex justify-center">
        <SafeImage
          src={INVITE_CONFIG.images.paithaniBorder}
          alt={copy.alts.paithaniBorder}
          width={480}
          height={64}
          sizes="(max-width: 480px) 100vw, 440px"
          loading="lazy"
          className="h-8 w-full rounded object-cover opacity-90"
        />
      </div>
    </section>
  );
}
