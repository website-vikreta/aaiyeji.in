"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarHeart, Heart, MapPin } from "lucide-react";
import { WEDDING_META } from "@/data/weddingData";
import { LaceDivider, RoyalCameoCrest } from "./RoyalOrnament";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const updateCountdown = () => {
      setTimeLeft(getTimeRemaining(WEDDING_META.targetIsoDate));
    };
    const immediate = window.setTimeout(updateCountdown, 0);
    const timer = window.setInterval(updateCountdown, 1000);
    return () => {
      window.clearTimeout(immediate);
      window.clearInterval(timer);
    };
  }, []);

  const units = [
    { label: "Days", value: timeLeft?.days ?? 72 },
    { label: "Hrs", value: timeLeft?.hours ?? 0 },
    { label: "Min", value: timeLeft?.minutes ?? 0 },
    { label: "Sec", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <section className="relative overflow-hidden bg-porcelain-lattice py-14 sm:py-20 lg:py-24 text-ink">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Porcelain Folio */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-champagne/45 bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-mauve shadow-sm">
              <Heart className="h-3.5 w-3.5 fill-petal text-petal" />
              <span>{WEDDING_META.brand} · Royal Love Folio</span>
            </div>

            <p className="mt-6 font-script text-4xl sm:text-5xl text-petal">
              Forever Begins With Love
            </p>

            <h1 className="mt-1 font-display text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.03] text-amethyst">
              {WEDDING_META.bride}{" "}
              <span className="font-editorial italic font-normal rose-gold-shimmer">
                &amp;
              </span>{" "}
              {WEDDING_META.groom}
            </h1>

            <div className="mt-4 flex justify-center lg:justify-start">
              <LaceDivider className="w-52 h-6" tone="amethyst" />
            </div>

            <p className="mt-4 max-w-xl mx-auto lg:mx-0 font-editorial italic text-xl sm:text-2xl text-ink/80 leading-relaxed">
              “He is my quiet morning, she is my starlit sky.” Join the Kapoor
              and Malhotra families for a three-day celebration of romance,
              roses, and sacred vows.
            </p>

            {/* Date & Palace Pill Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-petal/40 bg-petal-soft/45 px-4 py-2">
                <CalendarHeart className="h-3.5 w-3.5 text-amethyst" />
                {WEDDING_META.datesLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne/45 bg-champagne-mist px-4 py-2">
                <MapPin className="h-3.5 w-3.5 text-champagne" />
                {WEDDING_META.venueTitle}, Hyderabad
              </span>
            </div>

            {/* Compact Ribbon Countdown */}
            <div className="mt-8 inline-flex items-center gap-3 sm:gap-5 rounded-2xl border border-champagne/40 bg-white/85 px-5 py-3.5 shadow-[0_14px_38px_rgba(75,35,64,0.08)] backdrop-blur-sm">
              {units.map((u, idx) => (
                <React.Fragment key={u.label}>
                  <div className="text-center min-w-[3rem]">
                    <div className="font-display text-2xl sm:text-3xl font-semibold text-amethyst tabular-nums">
                      {String(u.value).padStart(2, "0")}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-mauve">
                      {u.label}
                    </div>
                  </div>
                  {idx < units.length - 1 && (
                    <span className="text-champagne/60 font-editorial text-xl">:</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#rsvp"
                className="rounded-full bg-amethyst px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain shadow-[0_12px_30px_rgba(75,35,64,0.28)] hover:bg-amethyst-deep transition-all"
              >
                Send Your Blessing &amp; RSVP
              </a>
              <a
                href="#story"
                className="rounded-full border border-amethyst/25 bg-white/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-amethyst hover:bg-rosewater transition-colors"
              >
                Read Our Story
              </a>
            </div>
          </div>

          {/* Right Ornate Double-Framed Cameo Arch Visual */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg">
              {/* Outer decorative offset cameo border */}
              <div
                className="pointer-events-none absolute -inset-3 sm:-inset-4 cameo-arch border border-champagne/55"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden cameo-arch border-4 border-white shadow-[0_30px_90px_rgba(75,35,64,0.18)]">
                <Image
                  src="/images/hero-palace-rose-arch.webp"
                  alt="White marble palace arch draped in blush and crimson roses at twilight"
                  fill
                  priority
                  className="object-cover animate-ken-burns"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(75,35,64,0) 60%, rgba(46,19,39,0.58) 100%)",
                  }}
                />

                {/* Bottom translucent pearl cameo ribbon */}
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/40 bg-porcelain/88 px-5 py-3.5 text-center backdrop-blur-md shadow-lg">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-mauve">
                    Valentine&apos;s Weekend · 2027
                  </p>
                  <p className="mt-0.5 font-editorial italic text-base sm:text-lg text-amethyst">
                    “A thousand roses beneath the Mirror of the Sky”
                  </p>
                </div>
              </div>

              {/* Floating Porcelain Crest Medallion */}
              <div className="absolute -top-5 -right-3 sm:-right-5 flex h-20 w-20 items-center justify-center rounded-full border border-champagne/60 bg-porcelain shadow-[0_12px_32px_rgba(75,35,64,0.18)]">
                <RoyalCameoCrest className="h-14 w-14 text-amethyst" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
