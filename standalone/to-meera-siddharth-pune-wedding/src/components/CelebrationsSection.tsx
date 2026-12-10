"use client";

import React from "react";
import { Calendar, CalendarPlus, MapPin, Sparkles } from "lucide-react";
import { WEDDING_DATA, WeddingEvent } from "@/data/weddingData";
import {
  HaldiArtwork,
  MandapArtwork,
  OrnamentalDivider,
  SangeetArtwork,
} from "@/components/RomanticArtworks";

function escapeIcsText(val: string) {
  return String(val || "")
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function downloadEventIcs(event: WeddingEvent, coupleNames: string) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MograChandani//MaharashtrianWedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-${event.date}@meera-siddharth.mogra`,
    `DTSTAMP:${event.startIso}`,
    `DTSTART:${event.startIso}`,
    `DTEND:${event.endIso}`,
    `SUMMARY:${escapeIcsText(`${coupleNames} — ${event.name}`)}`,
    `DESCRIPTION:${escapeIcsText(
      `${event.description} Dress code: ${event.dressCode}`
    )}`,
    `LOCATION:${escapeIcsText(`${event.venue}, ${event.address}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.id}-meera-siddharth.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function renderEventArtwork(artKey: WeddingEvent["artKey"]) {
  if (artKey === "haldi") {
    return (
      <HaldiArtwork className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105" />
    );
  }
  if (artKey === "sangeet") {
    return (
      <SangeetArtwork className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105" />
    );
  }
  return (
    <MandapArtwork className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105" />
  );
}

export function CelebrationsSection() {
  return (
    <section
      id="celebrations"
      className="relative overflow-hidden bg-gradient-to-b from-[#24162D] via-[#1D1427] to-[#102D25] py-20 text-[#F1E8D9] md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-sans-editorial text-xs font-semibold uppercase tracking-[0.28em] text-[#C5A36A]">
            Chapter II · Wedding Celebrations
          </p>
          <h2
            className="font-serif-display mt-3 font-medium text-[#F1E8D9]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            Three Chapters of Joy
          </h2>
          <OrnamentalDivider light />
        </div>

        <div className="mt-16 space-y-24">
          {WEDDING_DATA.events.map((ev, index) => {
            const reverse = index % 2 === 1;
            const frameShape =
              index === 0
                ? "rounded-t-[140px] rounded-b-2xl"
                : index === 1
                ? "rounded-2xl"
                : "rounded-3xl";

            return (
              <article
                key={ev.id}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`relative ${
                    reverse ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"
                  }`}
                >
                  <div
                    className={`overflow-hidden border border-[#C5A36A]/35 shadow-2xl ${frameShape}`}
                  >
                    {renderEventArtwork(ev.artKey)}
                  </div>
                </div>

                <div
                  className={
                    reverse
                      ? "lg:order-1 lg:col-span-5 lg:pr-4"
                      : "lg:col-span-5 lg:pl-4"
                  }
                >
                  <span className="font-devanagari text-sm text-[#C5A36A]">
                    {ev.marathiLabel}
                  </span>

                  <h3
                    className="font-serif-display mt-1 font-medium text-[#F1E8D9]"
                    style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
                  >
                    {ev.name}
                  </h3>

                  <p className="font-sans-editorial mt-3 text-sm leading-relaxed text-[#F1E8D9]/80 sm:text-base">
                    {ev.description}
                  </p>

                  <dl className="font-sans-editorial mt-6 space-y-2.5 border-t border-[#C5A36A]/25 pt-5 text-sm">
                    <div className="flex items-center gap-3 text-[#F1E8D9]/90">
                      <Calendar className="h-4 w-4 shrink-0 text-[#C5A36A]" />
                      <span>
                        {ev.dateDisplay} · {ev.time}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[#F1E8D9]/90">
                      <MapPin className="h-4 w-4 shrink-0 text-[#C5A36A]" />
                      <span>
                        {ev.venue}, {ev.address}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[#C9A3A7]">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#C5A36A]" />
                      <span>Dress Code: {ev.dressCode}</span>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() =>
                      downloadEventIcs(ev, WEDDING_DATA.couple.displayNames)
                    }
                    className="font-sans-editorial mt-7 inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#C5A36A]/60 bg-[#102D25]/65 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A36A] transition-colors hover:bg-[#C5A36A] hover:text-[#102D25]"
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
