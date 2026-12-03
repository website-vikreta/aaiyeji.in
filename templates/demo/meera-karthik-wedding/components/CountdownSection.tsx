"use client";

import React, { useEffect, useState } from "react";
import { COUPLE } from "../data/kalyanamData";
import {
  KuthuvilakkuIllustration,
  SilkWaveTransition,
} from "./Illustrations";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const initial = setTimeout(() => {
      setTimeLeft(getTimeLeft(COUPLE.muhurthamIso));
    }, 0);
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(COUPLE.muhurthamIso));
    }, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(timer);
    };
  }, []);

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Hours", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Minutes", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Seconds", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Seamless wave from Hero Kumkum into Vibrant Haldi Marigold */}
      <SilkWaveTransition
        topColor="#691216"
        bottomColor="#FBBF24"
        zariColor="#FFFBEB"
      />

      {/* Main Vibrant Haldi-Marigold Canvas (NO CARDS) */}
      <div className="surface-haldi-marigold text-[#2C100B] py-16 sm:py-24 px-5 sm:px-10 relative">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 sm:gap-8">
          {/* Left Illustrated Brass Lamp */}
          <div className="hidden lg:block shrink-0 drop-shadow-[0_12px_20px_rgba(124,45,18,0.28)]">
            <KuthuvilakkuIllustration className="w-24 h-52" />
          </div>

          <div className="flex-1 text-center">
            <p className="font-devanagari text-lg sm:text-xl font-bold text-[#7F1D1D] mb-2">
              ॥ मंगलम् भगवान विष्णुः ॥
            </p>
            <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl text-[#2C100B] tracking-tight leading-tight">
              Counting Down to the Sacred Muhurtham
            </h2>
            <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#5B140C] font-semibold">
              {COUPLE.muhurthamDisplay}
            </p>

            {/* Open Typographic Countdown Numerals — ZERO BOXES OR CARDS */}
            <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-y-8 gap-x-4 items-center">
              {units.map((unit, i) => (
                <div key={unit.label} className="relative flex flex-col items-center">
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 text-[#7F1D1D]/45 text-2xl font-display"
                    >
                      ✦
                    </span>
                  )}
                  <span className="font-display font-black text-6xl sm:text-7xl md:text-8xl tracking-tighter text-[#2C100B] leading-none tabular-nums">
                    {unit.value}
                  </span>
                  <span className="mt-2 h-[2px] w-10 bg-[#7F1D1D]/60" />
                  <span className="mt-2 text-xs sm:text-sm uppercase tracking-[0.26em] font-bold text-[#5B140C]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Illustrated Brass Lamp */}
          <div className="hidden lg:block shrink-0 drop-shadow-[0_12px_20px_rgba(124,45,18,0.28)]">
            <KuthuvilakkuIllustration className="w-24 h-52" />
          </div>
        </div>
      </div>

      {/* Wave transition into Temple Sandalwood Ivory */}
      <SilkWaveTransition
        topColor="#EA580C"
        bottomColor="#FFF9EE"
        zariColor="#9F1239"
      />
    </section>
  );
}
