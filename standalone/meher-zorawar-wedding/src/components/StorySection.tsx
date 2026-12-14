"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { PUNJABI_META } from "@/data/punjabiWeddingData";
import { PhulkariDiamondDivider } from "./PunjabiOrnament";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function StorySection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(getCountdown(PUNJABI_META.targetIsoDate));
    const immediate = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(immediate);
      window.clearInterval(timer);
    };
  }, []);

  const units = [
    { label: "Days", value: timeLeft?.days ?? 350 },
    { label: "Hours", value: timeLeft?.hours ?? 0 },
    { label: "Mins", value: timeLeft?.minutes ?? 0 },
    { label: "Secs", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-terracotta-bandhani py-20 sm:py-28 text-khaddar"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Couple Portrait in Punjabi Arch */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-3xl border-4 border-sarson shadow-[0_28px_80px_rgba(0,0,0,0.35)]">
                <Image
                  src="/images/punjabi-couple-anand.webp"
                  alt="Meher in rani-pink lehenga with chooda and kalire beside Zorawar in ivory sherwani and crimson pagri"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-sarson bg-khaddar px-5 py-2 shadow-md flex items-center gap-2">
                <Heart className="h-3.5 w-3.5 fill-chooda text-chooda" />
                <span className="font-editorial italic text-sm font-semibold text-chooda">
                  Two Hearts · Four Laavan
                </span>
              </div>
            </div>
          </div>

          {/* Right: Love Story & Live Countdown */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-sarson px-4 py-1 text-[11px] font-bold uppercase tracking-[0.28em] text-ink">
              From Chandigarh Chai to Amritsar Forever
            </span>
            <h2 className="mt-3 font-festive text-4xl sm:text-5xl text-khaddar leading-tight">
              Meher &amp; Zorawar&apos;s Story
            </h2>
            <PhulkariDiamondDivider className="mt-4 w-52 h-6" />

            <div className="mt-6 space-y-4 font-editorial italic text-xl text-khaddar/95 leading-relaxed">
              <p>
                “It began at a rainy bookshop café in Chandigarh Sector 17, where
                Zorawar insisted on sharing his umbrella and a plate of hot
                samosas—and somehow turned a twenty-minute coffee into an
                entire monsoon afternoon.”
              </p>
              <p className="text-lg not-italic font-sans text-khaddar/85">
                Three winters of late-night highway drives through golden sarson
                fields, family Roka laughter, and dancing at cousins&apos; weddings
                later, we are ready to walk our four sacred Laavan together in
                Amritsar.
              </p>
            </div>

            {/* Gill & Sandhu Families */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-khaddar p-4 text-ink shadow-md">
                <p className="font-script text-3xl text-phulkari">
                  {PUNJABI_META.brideFull}
                </p>
                <p className="mt-1 text-xs text-ink/75">
                  {PUNJABI_META.brideParents}
                </p>
              </div>
              <div className="rounded-2xl bg-khaddar p-4 text-ink shadow-md">
                <p className="font-script text-3xl text-bagh">
                  {PUNJABI_META.groomFull}
                </p>
                <p className="mt-1 text-xs text-ink/75">
                  {PUNJABI_META.groomParents}
                </p>
              </div>
            </div>

            {/* Countdown to Anand Karaj */}
            <div className="mt-7 rounded-2xl bg-khaddar p-5 text-ink shadow-md">
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-phulkari mb-3">
                Countdown to Anand Karaj (23 Nov 2027)
              </p>
              <div className="grid grid-cols-4 gap-3 text-center">
                {units.map((u) => (
                  <div
                    key={u.label}
                    className="rounded-xl bg-sarson/25 py-2.5 px-2"
                  >
                    <div className="font-festive text-2xl sm:text-3xl text-chooda tabular-nums">
                      {String(u.value).padStart(2, "0")}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-ink/75">
                      {u.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
