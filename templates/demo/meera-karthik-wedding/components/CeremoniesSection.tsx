"use client";

import React from "react";
import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { CEREMONIES, CeremonyEvent, COUPLE } from "../data/kalyanamData";
import { CeremonyMotifIllustration, SilkWaveTransition } from "./Illustrations";

function downloadIcs(ev: CeremonyEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MeeraAndKarthik//Kalyanam//EN",
    "BEGIN:VEVENT",
    `UID:${ev.id}@meerakarthik.in`,
    `DTSTAMP:20261202T070000Z`,
    `DTSTART:${ev.startIso}`,
    `DTEND:${ev.endIso}`,
    `SUMMARY:${ev.title} — ${COUPLE.bride} & ${COUPLE.groom}`,
    `DESCRIPTION:${ev.description} Attire: ${ev.attire}`,
    `LOCATION:${ev.venueArea}, ${COUPLE.venueName}, ${COUPLE.venueNeighborhood}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${ev.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const BAND_STYLES: Record<string, string> = {
  haldi:
    "bg-gradient-to-br from-[#F59E0B] via-[#EA580C] to-[#C2410C] text-[#2C100B]",
  emerald:
    "surface-banana-emerald text-[#FFF9EE]",
  kumkum:
    "surface-kumkum-crimson text-[#FFF9EE]",
  magenta:
    "bg-gradient-to-br from-[#701A75] via-[#86198F] to-[#9D174D] text-[#FFF9EE]",
};

export default function CeremoniesSection() {
  return (
    <section id="ceremonies" className="relative overflow-hidden">
      <SilkWaveTransition
        topColor="#FFF9EE"
        bottomColor="#114728"
        zariColor="#F59E0B"
      />

      {/* Section Intro Banner on Deep Banana-Leaf Emerald */}
      <div className="surface-banana-emerald text-[#FFF9EE] pt-16 pb-14 px-5 sm:px-10 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="font-devanagari text-lg sm:text-xl text-[#FDE047] mb-2">
            ॥ उत्सव कार्यक्रम ॥
          </p>
          <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight leading-none">
            Four Auspicious Celebrations
          </h2>
          <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#FEF3C7]/90">
            Three days of vibrant silks, temple music, sacred fire, and abundant hospitality.
          </p>
        </div>
      </div>

      {/* Continuous Full-Bleed Colored Ritual Bands — ZERO CARDS */}
      <div>
        {CEREMONIES.map((ev, index) => {
          const isHaldi = ev.bgAccent === "haldi";
          return (
            <div
              key={ev.id}
              className={`${BAND_STYLES[ev.bgAccent]} py-16 sm:py-24 px-5 sm:px-10 relative border-t border-[#FBBF24]/35`}
            >
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Oversized Ritual Number + Custom Folk Illustration */}
                <div
                  className={`lg:col-span-4 flex items-center gap-6 ${
                    index % 2 === 1 ? "lg:order-2 lg:justify-end" : ""
                  }`}
                >
                  <span
                    className={`font-display font-black text-7xl sm:text-8xl md:text-9xl leading-none select-none ${
                      isHaldi ? "text-[#7F1D1D]/28" : "text-[#FDE047]/30"
                    }`}
                  >
                    {ev.number}
                  </span>
                  <CeremonyMotifIllustration
                    motif={ev.motif}
                    className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 drop-shadow-md"
                  />
                </div>

                {/* Open Flowing Typography & Attire Swatches */}
                <div
                  className={`lg:col-span-8 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <p
                    className={`font-devanagari text-sm sm:text-base font-bold tracking-wider ${
                      isHaldi ? "text-[#7F1D1D]" : "text-[#FDE047]"
                    }`}
                  >
                    {ev.sanskritTag}
                  </p>

                  <h3 className="mt-2 font-display font-black text-3xl sm:text-5xl tracking-tight leading-[1.08]">
                    {ev.title}
                  </h3>

                  <div
                    className={`mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base font-semibold ${
                      isHaldi ? "text-[#4A140A]" : "text-[#FEF3C7]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-4 h-4 shrink-0" />
                      {ev.dateLabel} · {ev.timeLabel}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4 shrink-0" />
                      {ev.venueArea}
                    </span>
                  </div>

                  <p
                    className={`mt-5 text-base sm:text-lg leading-relaxed max-w-2xl ${
                      isHaldi ? "text-[#2C100B]/90 font-medium" : "text-[#FFF9EE]/90"
                    }`}
                  >
                    {ev.description}
                  </p>

                  {/* Inline Attire Palette & Calendar Pill */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-5 pt-5 border-t border-current/20">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs uppercase tracking-[0.22em] font-bold opacity-85">
                        Silks &amp; Palette:
                      </span>
                      <div className="flex items-center gap-2">
                        {ev.swatches.map((s) => (
                          <span
                            key={s.name}
                            title={s.name}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold"
                          >
                            <span
                              className="w-4 h-4 rounded-full ring-2 ring-white/70 inline-block"
                              style={{ backgroundColor: s.hex }}
                            />
                            <span className="hidden sm:inline">{s.name}</span>
                          </span>
                        ))}
                      </div>
                      <span className="text-xs sm:text-sm italic font-editorial opacity-90">
                        — {ev.attire}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => downloadIcs(ev)}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-bold transition-transform hover:scale-[1.03] cursor-pointer ${
                        isHaldi
                          ? "bg-[#7F1D1D] text-[#FFF9EE]"
                          : "bg-[#FACC15] text-[#2C100B]"
                      }`}
                    >
                      <CalendarPlus className="w-4 h-4" />
                      Save to Calendar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
