"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, HeartHandshake } from "lucide-react";
import { UTSAV_DATA } from "@/data/utsavData";

function computeTimeLeft(dateStr: string) {
  const target = new Date(`${dateStr}T16:45:00+05:30`).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownBar() {
  const [left, setLeft] = useState({
    days: 92,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const tick = () => setLeft(computeTimeLeft(UTSAV_DATA.weddingDate));
    const init = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(init);
      window.clearInterval(id);
    };
  }, []);

  const items = [
    { label: "Days", value: left.days },
    { label: "Hours", value: left.hours },
    { label: "Mins", value: left.minutes },
    { label: "Secs", value: left.seconds },
  ];

  return (
    <div className="mt-6 flex items-center justify-center gap-4 sm:gap-6 lg:justify-start">
      {items.map((u) => (
        <div
          key={u.label}
          className="min-w-[64px] rounded-2xl border border-[#EE9B00]/45 bg-[#064245]/65 px-3 py-2 text-center backdrop-blur-sm"
        >
          <div className="font-display text-2xl font-bold text-[#EE9B00] sm:text-3xl">
            {String(u.value).padStart(2, "0")}
          </div>
          <div className="font-sans-body text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFF7EC]/80">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-[#064245] pb-16 pt-24"
    >
      {/* Full-bleed Golden Hour Udaipur Sunset Couple Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero-sunset-couple.webp"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#064245]/92 via-[#064245]/55 to-[#E04826]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#064245] via-transparent to-[#1B2347]/45" />
      </div>

      {/* Main Content Split */}
      <div className="relative z-20 mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="text-center lg:col-span-6 lg:text-left">
          <p className="font-devanagari text-base font-medium text-[#EE9B00] sm:text-lg">
            {UTSAV_DATA.couple.marathiBlessing}
          </p>

          <p className="font-sans-body mt-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#FFF7EC]/90">
            {UTSAV_DATA.hero.overline}
          </p>

          <h1
            className="font-display mt-3 font-bold leading-[0.95] tracking-tight text-[#FFF7EC] drop-shadow-md"
            style={{ fontSize: "clamp(3rem, 7.2vw, 5.4rem)" }}
          >
            <span className="block">{UTSAV_DATA.couple.bride}</span>
            <span className="font-display my-1 block text-3xl font-normal italic text-[#EE9B00] sm:text-4xl">
              &amp;
            </span>
            <span className="block">{UTSAV_DATA.couple.groom}</span>
          </h1>

          <p className="font-sans-body mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#FFF7EC]/90 sm:text-base lg:mx-0">
            {UTSAV_DATA.hero.invitationLine}
          </p>

          <div className="mt-6 inline-flex flex-col items-center rounded-2xl border border-[#EE9B00]/50 bg-[#064245]/75 px-5 py-3 backdrop-blur-md lg:items-start">
            <span className="font-display text-xl font-semibold tracking-wide text-[#EE9B00] sm:text-2xl">
              {UTSAV_DATA.weddingDateDisplay} · {UTSAV_DATA.city}
            </span>
            <span className="font-devanagari mt-0.5 text-xs text-[#FFF7EC]/85">
              {UTSAV_DATA.couple.subtitle}
            </span>
          </div>

          <CountdownBar />

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#rsvp"
              className="font-sans-body inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#E04826] to-[#C2185B] px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FFF7EC] shadow-lg transition-transform hover:scale-105"
            >
              <HeartHandshake className="h-4 w-4 text-[#EE9B00]" />
              <span>Kindly RSVP</span>
            </a>
          </div>
        </div>

        {/* Right Framed Realistic Character Illustration Card */}
        <div className="mx-auto w-full max-w-md lg:col-span-6">
          <div className="overflow-hidden rounded-t-[160px] rounded-b-3xl border-2 border-[#EE9B00]/75 bg-[#FFF7EC] p-2.5 shadow-[0_28px_60px_rgba(6,24,28,0.65)]">
            <div className="overflow-hidden rounded-t-[150px] rounded-b-2xl">
              <img
                src="/images/couple-portrait-arch.webp"
                alt="Realistic watercolour portrait of Tara and Kabir"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
            <div className="bg-[#FFF7EC] px-4 py-3 text-center">
              <p className="font-display text-lg font-semibold text-[#064245]">
                {UTSAV_DATA.couple.brideFull} &amp; {UTSAV_DATA.couple.groomFull}
              </p>
              <p className="font-sans-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C2185B]">
                Rangmahal Lake Palace · Udaipur
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Hint */}
      <a
        href="#story"
        aria-label="Scroll to Our Story"
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-[#EE9B00] transition-opacity hover:opacity-80"
      >
        <span className="font-sans-body text-[10px] font-semibold uppercase tracking-[0.24em]">
          {UTSAV_DATA.hero.scrollHint}
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
