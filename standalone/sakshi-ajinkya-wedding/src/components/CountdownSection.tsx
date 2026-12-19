import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { EASE_SILK, editorialReveal } from '../lib/motion';

interface CountdownSectionProps {
  lang: Language;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function getTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, completed: false };
}

function formatNumber(n: number, lang: Language): string {
  const padded = String(n).padStart(2, '0');
  if (lang !== 'mr') return padded;
  const devanagari = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return padded.replace(/\d/g, (d) => devanagari[Number(d)]);
}

export function CountdownSection({ lang }: CountdownSectionProps) {
  const targetMs = new Date(WEDDING_DATA.weddingTargetISO).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(targetMs));
  const prefersReduced = useReducedMotion() ?? false;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  const units = [
    { key: 'days', value: timeLeft.days, label: WEDDING_DATA.countdown.labels.days[lang] },
    { key: 'hours', value: timeLeft.hours, label: WEDDING_DATA.countdown.labels.hours[lang] },
    { key: 'minutes', value: timeLeft.minutes, label: WEDDING_DATA.countdown.labels.minutes[lang] },
    { key: 'seconds', value: timeLeft.seconds, label: WEDDING_DATA.countdown.labels.seconds[lang] },
  ];

  return (
    <section className="relative px-6 pt-2 pb-12 text-center">
      <motion.div
        {...editorialReveal(0, prefersReduced)}
        className="mx-auto flex max-w-[356px] flex-col items-center"
      >
        {/* Delicate Floral Divider Connecting Save the Date -> Countdown */}
        <div
          className="mb-5 flex w-full max-w-[240px] items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B99A62]/60" />
          <img
            src={WEDDING_DATA.illustrations.lotusPetalSingle}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-5 w-7 object-contain opacity-85"
          />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B99A62]/60" />
        </div>

        <p className="text-[10.5px] font-medium tracking-[0.26em] text-[#B99A62] uppercase">
          {WEDDING_DATA.countdown.eyebrow[lang]}
        </p>

        {timeLeft.completed ? (
          <p className="font-display mt-5 text-xl italic text-[#143A6B]">
            {WEDDING_DATA.countdown.completedMessage[lang]}
          </p>
        ) : (
          <div className="mt-5 grid w-full grid-cols-4 divide-x divide-[#B99A62]/35 border-y border-[#B99A62]/30 py-4">
            {units.map((unit) => {
              const formatted = formatNumber(unit.value, lang);
              return (
                <div key={unit.key} className="flex flex-col items-center">
                  <div className="relative flex h-10 items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={formatted}
                        initial={
                          prefersReduced
                            ? { opacity: 0 }
                            : { y: 10, opacity: 0 }
                        }
                        animate={{ y: 0, opacity: 1 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { y: -10, opacity: 0 }
                        }
                        transition={{ duration: 0.35, ease: EASE_SILK }}
                        className="font-display text-[32px] font-normal leading-none text-[#143A6B] tabular-nums"
                      >
                        {formatted}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="mt-1.5 text-[9.5px] font-medium tracking-[0.18em] text-[#786E66] uppercase">
                    {unit.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </section>
  );
}
