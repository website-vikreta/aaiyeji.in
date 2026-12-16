"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_CONFIG, type Lang } from "@/content/invite.config";
import { Foliage } from "@/components/Foliage";
import { SafeImage } from "@/components/SafeImage";

interface HeroProps {
  lang: Lang;
  gateOpened: boolean;
}

export function Hero({ lang, gateOpened }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const copy = INVITE_CONFIG.locales[lang];
  const scriptFontClass =
    lang === "mr" ? "font-scriptMr" : "font-scriptEn";

  return (
    <section
      aria-label={copy.hero.coupleNames}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-puneri-bg px-6 pb-10 pt-[max(1.5rem,env(safe-area-inset-top))]"
    >
      {/* Parallax foliage in all 4 corners */}
      <Foliage alt={copy.alts.foliage} mode="parallax" priority />

      {/* Hanging bells across the top */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { y: -24, opacity: 0 }}
        animate={gateOpened ? { y: 0, opacity: 1 } : { y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 110, damping: 14 }}
        className="relative z-10 w-full max-w-[400px]"
      >
        <SafeImage
          src={INVITE_CONFIG.images.bells}
          alt={copy.alts.bells}
          width={640}
          height={240}
          sizes="(max-width: 480px) 92vw, 400px"
          priority
          className="h-auto w-full object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.65)]"
        />
      </motion.div>

      {/* Center auspicious invocation, emblem, couple names, date */}
      <div className="relative z-10 my-auto flex flex-col items-center py-4 text-center">
        <p className="text-sm font-medium tracking-[0.16em] text-puneri-gold">
          {copy.hero.invocation}
        </p>

        <div className="relative mt-3 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="candle-glow absolute h-32 w-32 rounded-full"
          />
          <SafeImage
            src={INVITE_CONFIG.images.emblem}
            alt={copy.alts.emblem}
            width={120}
            height={120}
            sizes="96px"
            priority
            className="relative h-24 w-24 object-contain"
          />
        </div>

        <h2
          className={`gold-shimmer-text mt-3 leading-[1.15] ${scriptFontClass}`}
          style={{
            fontSize:
              lang === "mr"
                ? "clamp(2.5rem, 11vw, 3.6rem)"
                : "clamp(3rem, 13vw, 4.4rem)",
          }}
        >
          {copy.hero.coupleNames}
        </h2>

        <div className="my-3 h-px w-28 bg-gradient-to-r from-transparent via-puneri-gold to-transparent" />

        <p className="text-base font-semibold tracking-wide text-puneri-ivory">
          {copy.hero.date}
        </p>
        <p className="mt-0.5 text-sm text-puneri-muted">{copy.hero.city}</p>
      </div>

      {/* Hero feature art: Ganpati with slow floating animation */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { y: [0, -8, 0] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-full max-w-[230px]"
      >
        <div
          aria-hidden="true"
          className="candle-glow pointer-events-none absolute inset-0 scale-110 rounded-full"
        />
        <SafeImage
          src={INVITE_CONFIG.images.ganpati}
          alt={copy.alts.ganpati}
          width={360}
          height={360}
          sizes="230px"
          priority
          className="relative h-auto w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
        />
      </motion.div>
    </section>
  );
}
