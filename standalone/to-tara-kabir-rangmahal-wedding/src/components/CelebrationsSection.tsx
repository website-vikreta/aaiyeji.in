"use client";

import React from "react";
import { Calendar, CalendarPlus, MapPin, Sparkles } from "lucide-react";
import { UTSAV_DATA, UtsavEvent } from "@/data/utsavData";

function escapeIcs(v: string) {
  return String(v || "")
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function downloadIcs(ev: UtsavEvent, couple: string) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SuryaRangmahal//UdaipurWedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${ev.id}-${ev.date}@tara-kabir.udaipur`,
    `DTSTAMP:${ev.startIso}`,
    `DTSTART:${ev.startIso}`,
    `DTEND:${ev.endIso}`,
    `SUMMARY:${escapeIcs(`${couple} — ${ev.name}`)}`,
    `DESCRIPTION:${escapeIcs(`${ev.description} Dress code: ${ev.dressCode}`)}`,
    `LOCATION:${escapeIcs(`${ev.venue}, ${ev.address}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${ev.id}-tara-kabir.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function CelebrationsSection() {
  return (
    <section
      id="celebrations"
      className="relative overflow-hidden bg-gradient-to-b from-[#0B6E6E] via-[#064245] to-[#1B2347] py-20 text-[#FFF7EC] md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-sans-body text-xs font-bold uppercase tracking-[0.28em] text-[#EE9B00]">
            Chapter II · Wedding Celebrations
          </p>
          <h2
            className="font-display mt-3 font-bold text-[#FFF7EC]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            Four Vibrant Festivities
          </h2>
          <p className="font-sans-body mx-auto mt-3 max-w-lg text-sm text-[#FFF7EC]/80 sm:text-base">
            From afternoon dholak beats on the bougainvillea terrace to twilight
            pheras by Lake Pichola.
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {UTSAV_DATA.events.map((ev, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={ev.id}
                className="grid items-center gap-8 rounded-3xl border border-[#EE9B00]/30 bg-[#FFF7EC]/6 p-5 backdrop-blur-sm sm:p-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Illustrated Scene */}
                <div
                  className={`relative ${
                    reverse ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl border-2 border-[#EE9B00]/55 shadow-2xl">
                    <img
                      src={ev.sceneImage}
                      alt={ev.name}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                {/* Details + Painted Motif Medallion */}
                <div
                  className={
                    reverse ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"
                  }
                >
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#EE9B00]/60 bg-[#FFF7EC] p-1.5 shadow-md">
                      <img
                        src={ev.motifImage}
                        alt={`${ev.name} motif`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <span
                        className="font-devanagari inline-block rounded-full px-3 py-0.5 text-xs font-medium text-[#FFF7EC]"
                        style={{ backgroundColor: ev.accentColor }}
                      >
                        {ev.hindiLabel}
                      </span>
                      <h3
                        className="font-display mt-1 font-bold text-[#FFF7EC]"
                        style={{ fontSize: "clamp(1.85rem, 3.8vw, 2.75rem)" }}
                      >
                        {ev.name}
                      </h3>
                    </div>
                  </div>

                  <p className="font-sans-body mt-4 text-sm leading-relaxed text-[#FFF7EC]/85 sm:text-base">
                    {ev.description}
                  </p>

                  <dl className="font-sans-body mt-5 space-y-2 border-t border-[#EE9B00]/25 pt-4 text-sm">
                    <div className="flex items-center gap-3 text-[#FFF7EC]/90">
                      <Calendar className="h-4 w-4 shrink-0 text-[#EE9B00]" />
                      <span>
                        {ev.dateDisplay} · {ev.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[#FFF7EC]/90">
                      <MapPin className="h-4 w-4 shrink-0 text-[#EE9B00]" />
                      <span>
                        {ev.venue}, {ev.address}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[#FFD68A]">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#EE9B00]" />
                      <span>Attire: {ev.dressCode}</span>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() =>
                      downloadIcs(ev, UTSAV_DATA.couple.displayNames)
                    }
                    className="font-sans-body mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#EE9B00] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1B2347] shadow-md transition-colors hover:bg-[#FFF7EC]"
                  >
                    <CalendarPlus className="h-4 w-4" />
                    <span>Add to Calendar</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
