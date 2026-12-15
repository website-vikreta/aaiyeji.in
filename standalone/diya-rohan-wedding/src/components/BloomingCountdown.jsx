import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

function getRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { isPast: true, days: 0, hours: 0, mins: 0, secs: 0 };
  }
  return {
    isPast: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export function BloomingCountdown() {
  const reduced = useReducedMotionSafe();
  const [time, setTime] = useState(() =>
    getRemaining(weddingConfig.countdown.targetIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getRemaining(weddingConfig.countdown.targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: "days", value: time.days },
    { label: "hours", value: time.hours },
    { label: "minutes", value: time.mins },
    { label: "seconds", value: time.secs },
  ];

  return (
    <section
      id="the-date"
      className="relative overflow-hidden bg-garden-powder/35 py-24 text-garden-charcoal md:py-32"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 sm:px-10 md:grid-cols-12">
        {/* Typographic Countdown (no boxed digits) */}
        <div className="md:col-span-7">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-garden-olive">
            {weddingConfig.countdown.overline}
          </p>
          <h2
            className="mt-2 font-headline font-normal text-garden-charcoal"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4rem)" }}
          >
            {weddingConfig.weddingDateDisplay}
          </h2>
          <p className="mt-1 font-serif text-lg italic text-garden-olive">
            {weddingConfig.locationDisplay}
          </p>

          {time.isPast ? (
            <p className="mt-8 font-serif text-2xl italic text-garden-charcoal">
              {weddingConfig.countdown.pastMessage}
            </p>
          ) : (
            <div className="mt-10 flex flex-wrap items-baseline gap-8 border-t border-garden-dusty/50 pt-6">
              {units.map((u) => (
                <div key={u.label}>
                  <span className="font-serif text-4xl font-normal text-garden-charcoal sm:text-5xl">
                    {String(u.value).padStart(2, "0")}
                  </span>
                  <span className="ml-2 font-sans text-xs uppercase tracking-[0.18em] text-garden-olive">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Blooming SVG Lily */}
        <div className="flex justify-center md:col-span-5">
          <svg
            viewBox="0 0 200 220"
            className="h-56 w-52"
            aria-label="Blooming botanical lily illustration"
          >
            {/* Stem & leaves */}
            <path
              d="M100,210 Q96,155 100,108"
              stroke="#929E87"
              strokeWidth="2.4"
              fill="none"
            />
            <path
              d="M100,175 Q68,155 58,130 Q84,142 100,165 Z"
              fill="#DCE5D6"
              stroke="#929E87"
              strokeWidth="1"
            />
            <path
              d="M100,158 Q132,140 142,115 Q116,126 100,148 Z"
              fill="#DCE5D6"
              stroke="#929E87"
              strokeWidth="1"
            />

            {/* Blooming petals */}
            <motion.path
              d="M100,110 C75,85 68,48 92,34 C102,52 104,84 100,110 Z"
              fill="#F8F5EF"
              stroke="#C9B5A9"
              strokeWidth="1.2"
              initial={reduced ? undefined : { rotate: 16 }}
              whileInView={{ rotate: -18 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              style={{ transformOrigin: "100px 110px" }}
            />
            <motion.path
              d="M100,110 C125,85 132,48 108,34 C98,52 96,84 100,110 Z"
              fill="#F8F5EF"
              stroke="#C9B5A9"
              strokeWidth="1.2"
              initial={reduced ? undefined : { rotate: -16 }}
              whileInView={{ rotate: 18 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              style={{ transformOrigin: "100px 110px" }}
            />
            <motion.path
              d="M100,110 C84,76 86,38 100,22 C114,38 116,76 100,110 Z"
              fill="#F3DDE0"
              fillOpacity="0.65"
              stroke="#C9B5A9"
              strokeWidth="1.2"
              initial={reduced ? undefined : { scaleY: 0.85 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ transformOrigin: "100px 110px" }}
            />
            {/* Delicate stamens */}
            <path d="M100,104 L94,68 M100,104 L100,64 M100,104 L106,68" stroke="#B89A64" strokeWidth="1.1" />
            <circle cx="94" cy="67" r="2" fill="#D9C4A1" />
            <circle cx="100" cy="63" r="2" fill="#D9C4A1" />
            <circle cx="106" cy="67" r="2" fill="#D9C4A1" />
          </svg>
        </div>
      </div>
    </section>
  );
}
