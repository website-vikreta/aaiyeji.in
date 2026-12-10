import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarPlus, ExternalLink } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { buildGoogleCalendarUrl, downloadWeddingIcs } from "@/lib/calendar";
import { LotusDividerSvg, MandalaWatermarkSvg } from "@/components/decorations/EditorialArt";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getRemaining(isoTarget: string): CountdownState {
  const diff = new Date(isoTarget).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    isPast: false,
  };
}

interface CountdownSectionProps {
  onToast: (message: string) => void;
}

/**
 * Section 5 — Wedding Countdown.
 * Soft coral pink & butter yellow editorial countdown with oversized serif numerals.
 */
export function CountdownSection({ onToast }: CountdownSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() =>
    getRemaining(WEDDING_CONFIG.date.isoTarget)
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getRemaining(WEDDING_CONFIG.date.isoTarget));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const blocks = [
    { label: "Days", value: String(timeLeft.days).padStart(2, "0"), bg: "#F5C85B" },
    { label: "Hours", value: String(timeLeft.hours).padStart(2, "0"), bg: "#FFF7EA" },
    { label: "Minutes", value: String(timeLeft.minutes).padStart(2, "0"), bg: "#A9C6B5" },
    { label: "Seconds", value: String(timeLeft.seconds).padStart(2, "0"), bg: "#8E9DD8" },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden border-t border-[#4E1E22]/20 bg-[#F4A7A9] py-12 sm:py-16 text-[#4E1E22]"
    >
      <MandalaWatermarkSvg
        color="#4E1E22"
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 w-80 h-80 opacity-[0.07]"
      />
      <MandalaWatermarkSvg
        color="#4E1E22"
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-80 h-80 opacity-[0.07]"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 text-center">
        <span
          className="inline-block rounded-full border border-[#4E1E22]/35 bg-[#F8E8CE] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Countdown to the Pheras
        </span>

        <h2 className="mt-4 font-serif text-4xl sm:text-6xl font-semibold text-[#4E1E22]">
          {WEDDING_CONFIG.date.display}
        </h2>

        <div className="mt-3 flex justify-center">
          <LotusDividerSvg color="#4E1E22" accentColor="#F5C85B" className="w-48 h-7" />
        </div>

        {timeLeft.isPast ? (
          <p className="mt-10 font-serif text-3xl italic">
            The celebration has arrived!
          </p>
        ) : (
          <div
            aria-live="polite"
            className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {blocks.map((block, index) => (
              <motion.div
                key={block.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                style={{ backgroundColor: block.bg }}
                className="flex flex-col items-center justify-center border border-[#4E1E22]/35 px-4 py-8 sm:py-10 stationery-card"
              >
                <span className="font-serif text-6xl sm:text-7xl md:text-8xl font-semibold leading-none tabular-nums tracking-tight text-[#4E1E22]">
                  {block.value}
                </span>
                <span className="mt-3 text-xs font-bold uppercase tracking-[0.22em] text-[#4E1E22]/80">
                  {block.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              downloadWeddingIcs();
              onToast("Wedding date (.ics) downloaded.");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#4E1E22]/45 bg-[#F5C85B] px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#4E1E22] stationery-pill transition-transform hover:-translate-y-0.5"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            <span>Add to Calendar (.ics)</span>
          </button>

          <a
            href={buildGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#4E1E22]/45 bg-[#F8E8CE] px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#4E1E22] stationery-pill transition-transform hover:-translate-y-0.5"
          >
            <span>Google Calendar</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
