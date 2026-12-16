"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { INVITE_CONFIG, type Lang } from "@/content/invite.config";
import { Foliage } from "@/components/Foliage";
import { SafeImage } from "@/components/SafeImage";

interface GateProps {
  lang: Lang;
  onStartMusic: () => void;
  onOpened: () => void;
}

const SESSION_KEY = "aditya-sayali-gate-opened";

export function Gate({ lang, onStartMusic, onOpened }: GateProps) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(true);
  const [opening, setOpening] = useState(false);

  const copy = INVITE_CONFIG.locales[lang];
  const scriptFontClass =
    lang === "mr" ? "font-scriptMr" : "font-scriptEn";

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "true") {
        setMounted(false);
        onOpened();
      }
    } catch {
      // sessionStorage unavailable; show gate normally
    }
  }, [onOpened]);

  useEffect(() => {
    if (!mounted) return;
    if (opening) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted, opening]);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onStartMusic();

    try {
      window.sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // ignore storage errors
    }

    const durationMs = prefersReduced ? 350 : 1450;
    window.setTimeout(() => {
      document.body.style.overflow = "";
      setMounted(false);
      onOpened();
    }, durationMs);
  };

  if (!mounted) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={copy.gate.openingLabel}
      initial={{ opacity: 1 }}
      animate={{ opacity: opening ? 0 : 1 }}
      transition={{ duration: prefersReduced ? 0.3 : 1.4, ease: "easeInOut" }}
      className="fixed inset-0 z-50 mx-auto flex h-[100dvh] w-full max-w-[480px] flex-col items-center justify-center overflow-hidden bg-puneri-bg px-6"
    >
      {/* 4-corner floating foliage */}
      <Foliage alt={copy.alts.foliage} mode="float" priority />

      {/* Split wada door reveal behind emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-90"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 74% 66% at 50% 52%, #000 58%, transparent 94%)",
          maskImage:
            "radial-gradient(ellipse 74% 66% at 50% 52%, #000 58%, transparent 94%)",
        }}
      >
        {/* Left half of door */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: opening ? "-105%" : "0%" }}
          transition={{ duration: prefersReduced ? 0.3 : 1.4, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ clipPath: "inset(0 50% 0 0)" }}
        >
          <SafeImage
            src={INVITE_CONFIG.images.door}
            alt={copy.alts.door}
            width={640}
            height={760}
            sizes="480px"
            priority
            className="h-full max-h-[82dvh] w-auto object-contain"
          />
        </motion.div>

        {/* Right half of door */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: opening ? "105%" : "0%" }}
          transition={{ duration: prefersReduced ? 0.3 : 1.4, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ clipPath: "inset(0 0 0 50%)" }}
        >
          <SafeImage
            src={INVITE_CONFIG.images.door}
            alt={copy.alts.door}
            width={640}
            height={760}
            sizes="480px"
            priority
            className="h-full max-h-[82dvh] w-auto object-contain"
          />
        </motion.div>

        {/* Dusk vignette */}
        <div className="absolute inset-0 bg-puneri-bg/55" />
      </div>

      {/* Bells swinging down on open */}
      <motion.div
        aria-hidden="true"
        initial={{ y: "-100%", opacity: 0 }}
        animate={
          opening
            ? { y: "0%", opacity: 1 }
            : { y: "-100%", opacity: 0 }
        }
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center"
      >
        <SafeImage
          src={INVITE_CONFIG.images.bells}
          alt={copy.alts.bells}
          width={640}
          height={260}
          sizes="480px"
          priority
          className="h-auto w-full max-w-[440px] object-contain"
        />
      </motion.div>

      {/* Center tap-to-open card */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label={copy.gate.openingLabel}
        className="relative z-10 flex min-h-[44px] flex-col items-center rounded-3xl border border-puneri-gold/35 bg-puneri-bg/75 px-7 py-8 text-center shadow-[0_0_50px_rgba(0,0,0,0.75)] backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puneri-gold"
      >
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="candle-glow absolute h-36 w-36 rounded-full"
          />
          <SafeImage
            src={INVITE_CONFIG.images.emblem}
            alt={copy.alts.emblem}
            width={140}
            height={140}
            sizes="128px"
            priority
            className="relative h-28 w-28 object-contain"
          />
        </div>

        <h1
          className={`gold-shimmer-text mt-4 leading-tight ${scriptFontClass} ${
            lang === "mr" ? "text-4xl" : "text-5xl"
          }`}
        >
          {copy.hero.coupleNames}
        </h1>

        <motion.span
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.65, 1, 0.65], scale: [0.98, 1.02, 0.98] }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-5 inline-flex min-h-[44px] items-center rounded-full border border-puneri-gold/60 bg-puneri-surface/80 px-5 py-2 text-sm font-medium tracking-wide text-puneri-ivory"
        >
          {copy.gate.tapToOpen}
        </motion.span>
      </button>
    </motion.div>
  );
}
