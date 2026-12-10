import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

function useCountdown(targetIso) {
  const calc = () => {
    const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calc);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  return timeLeft;
}

export default function NewspaperScene({ reducedMotion = false }) {
  const countdown = useCountdown(weddingConfig.wedding.isoDate);

  return (
    <section
      id="wedding-newspaper"
      className="relative py-16 sm:py-24 px-3 sm:px-6 paper-surface overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ornamental-overlay opacity-[0.09]"
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scaleY: 0.9, y: 20 }}
        whileInView={{ opacity: 1, scaleY: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative z-10 max-w-[740px] mx-auto origin-top"
      >
        {/* Illustrated Vintage Indian Newspaper — all HTML text layered strictly inside */}
        <div className="relative aspect-[1122/1402] w-full shadow-[0_24px_60px_rgba(58,29,36,0.18)]">
          <img
            src="/assets/newspaper/wedding-chronicles.webp"
            alt="The Wedding Chronicles — Vintage Indian Wedding Newspaper"
            loading="lazy"
            className="w-full h-full object-contain block select-none pointer-events-none"
          />

          <h2 className="sr-only">
            {weddingConfig.newspaper.masthead} — {weddingConfig.newspaper.subhead}
          </h2>

          {/* Left Ribbon Banner — centered horizontally and vertically inside frame */}
          <div className="absolute left-[4.2%] top-[26.7%] w-[26.6%] h-[5.8%] flex items-center justify-center text-center px-1 pointer-events-none">
            <span className="font-sans text-[5.5px] sm:text-[9px] tracking-[0.12em] sm:tracking-[0.15em] uppercase text-ink/90 font-semibold leading-tight">
              Special Wedding Edition
            </span>
          </div>

          {/* Right Ribbon Banner — centered horizontally and vertically inside frame */}
          <div className="absolute right-[4.2%] top-[26.7%] w-[26.6%] h-[5.8%] flex items-center justify-center text-center px-1 pointer-events-none">
            <span className="font-sans text-[5.5px] sm:text-[9px] tracking-[0.12em] sm:tracking-[0.15em] uppercase text-ink/90 font-semibold leading-tight">
              Jaipur • Feb 2027
            </span>
          </div>

          {/* Main Left Editorial Article Column — balanced vertically across 36%..76% */}
          <div className="absolute left-[5.5%] top-[36%] w-[58%] h-[40%] flex flex-col justify-between py-1 sm:py-2 px-1 sm:px-3">
            {/* Top Headline + Couple Heading + Invitation Lead */}
            <div className="text-center">
              <p className="font-playfair italic text-[8.5px] sm:text-base text-deepRose tracking-[0.06em] uppercase leading-tight">
                {weddingConfig.newspaper.subhead}
              </p>
              <h3 className="font-cormorant text-[20px] sm:text-[42px] font-bold text-ink tracking-[0.06em] mt-0.5 sm:mt-1.5 leading-none uppercase">
                {weddingConfig.couple.displayNames}
              </h3>
              <p className="font-sans text-[7.5px] sm:text-[12px] text-ink/85 leading-snug sm:leading-relaxed max-w-sm mx-auto mt-1 sm:mt-2">
                With their families by their side, Kritika and Rohan invite you to celebrate the
                beginning of their forever.
              </p>
            </div>

            {/* Thin Ornamental Separator */}
            <div className="flex items-center justify-center gap-2 my-0.5 sm:my-1">
              <span className="h-px flex-1 bg-ink/25" />
              <span className="w-1.5 h-1.5 rotate-45 border border-deepRose/70" />
              <span className="h-px flex-1 bg-ink/25" />
            </div>

            {/* Middle Supporting Two-Column Editorial Details */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 border-b border-ink/20 pb-1.5 sm:pb-3">
              <div className="border-r border-ink/20 pr-1.5 sm:pr-3">
                <p className="font-sans text-[6px] sm:text-[9px] tracking-[0.18em] uppercase text-deepRose font-bold">
                  The Celebration
                </p>
                <p className="font-sans text-[7px] sm:text-[11px] text-ink/80 leading-snug mt-0.5">
                  A beautiful celebration of love, family and togetherness awaits.
                </p>
              </div>
              <div>
                <p className="font-sans text-[6px] sm:text-[9px] tracking-[0.18em] uppercase text-deepRose font-bold">
                  The Wedding Details
                </p>
                <p className="font-playfair text-[8px] sm:text-[13px] font-semibold text-ink mt-0.5">
                  {weddingConfig.wedding.dateDisplay}
                </p>
              </div>
            </div>

            {/* Lower Supporting Editorial Details (indented past bottom-left bougainvillea arch) */}
            <div className="pl-[32%] sm:pl-[34%] grid grid-cols-1 gap-1.5 sm:gap-2.5 text-left">
              <div>
                <p className="font-sans text-[6px] sm:text-[9px] tracking-[0.18em] uppercase text-deepRose font-bold">
                  The Venue
                </p>
                <p className="font-sans text-[7px] sm:text-[11px] text-ink/85 leading-tight mt-0.5">
                  {weddingConfig.wedding.venueName}
                  <span className="block text-ink/70">{weddingConfig.wedding.city}</span>
                </p>
              </div>
              <div>
                <p className="font-sans text-[6px] sm:text-[9px] tracking-[0.18em] uppercase text-deepRose font-bold">
                  Save The Date
                </p>
                <p className="font-sans text-[7px] sm:text-[10.5px] text-ink/80 leading-snug mt-0.5">
                  Mark your calendars and join us for two unforgettable days of festivities.
                </p>
              </div>
            </div>
          </div>

          {/* Right Pink Editorial Column — Save The Date & Venue */}
          <div className="absolute left-[66.5%] top-[61%] w-[29%] h-[15%] flex flex-col items-center justify-center text-center px-1 sm:px-2">
            <p className="font-sans text-[6.5px] sm:text-[10px] tracking-[0.2em] uppercase text-deepRose font-bold">
              Save The Date
            </p>
            <p className="font-playfair text-[9px] sm:text-sm font-bold text-ink mt-0.5 sm:mt-1 leading-tight">
              {weddingConfig.wedding.dateDisplay}
            </p>
            <p className="font-sans text-[6.5px] sm:text-[11px] text-ink/80 mt-0.5 sm:mt-1 leading-tight">
              {weddingConfig.wedding.venueName}, {weddingConfig.wedding.city}
            </p>
          </div>

          {/* Bottom Editorial Strip — Live Countdown */}
          <div className="absolute left-[6%] top-[79.5%] w-[88%] h-[13.5%] flex flex-col items-center justify-center text-center">
            <p className="font-sans text-[6.5px] sm:text-[10px] tracking-[0.24em] uppercase text-ink/75 mb-1 sm:mb-2">
              Countdown to the Celebrations
            </p>
            <div className="flex items-center justify-center gap-3 sm:gap-8">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <span className="block font-playfair text-xs sm:text-2xl font-bold text-ink leading-none">
                    {String(item.value).padStart(2, '0')}
                  </span>
                  <span className="block font-sans text-[6px] sm:text-[9px] tracking-[0.16em] uppercase text-deepRose mt-0.5">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
