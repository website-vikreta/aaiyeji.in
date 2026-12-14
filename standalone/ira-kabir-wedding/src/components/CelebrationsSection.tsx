"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import { CELEBRATION_EVENTS, CelebrationEvent } from "@/data/weddingData";
import { LaceDivider } from "./RoyalOrnament";

function downloadIcs(event: CelebrationEvent) {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//IraAndKabir//Noor-e-Ishq//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@iraandkabir.royal`,
    `DTSTART;TZID=Asia/Kolkata:${event.ics.start}`,
    `DTEND;TZID=Asia/Kolkata:${event.ics.end}`,
    `SUMMARY:Ira & Kabir — ${event.title} (${event.poeticName})`,
    `DESCRIPTION:${event.description} | Attire: ${event.attireTitle} (${event.attireNote})`,
    `LOCATION:${event.ics.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const DAY_FILTERS = [
  { id: "all", label: "All 4 Gatherings" },
  { id: "day1", label: "14 Feb · Valentine's Day" },
  { id: "day2", label: "15 Feb · Haldi Sun" },
  { id: "day3", label: "16 Feb · Royal Vivah" },
] as const;

export default function CelebrationsSection() {
  const [filter, setFilter] = useState<(typeof DAY_FILTERS)[number]["id"]>("all");

  const visibleEvents = CELEBRATION_EVENTS.filter((event) => {
    if (filter === "all") return true;
    if (filter === "day1") return event.id === "gulab-mehendi" || event.id === "shab-e-ishq";
    if (filter === "day2") return event.id === "haldi-phoolon";
    return event.id === "royal-vivah";
  });

  return (
    <section
      id="celebrations"
      className="relative overflow-hidden bg-rose-lace py-22 sm:py-28 text-ink border-t border-champagne/25"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-mauve">
            14 – 16 February 2027 · Hyderabad
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-amethyst">
            The Royal Weekend Ledger
          </h2>
          <LaceDivider className="mt-4 w-52 h-6" tone="amethyst" />
        </div>

        {/* Day Filter Pills */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {DAY_FILTERS.map((tab) => {
            const active = tab.id === filter;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  active
                    ? "border-amethyst bg-amethyst text-porcelain shadow-md"
                    : "border-champagne/45 bg-white/85 text-ink/75 hover:border-petal hover:text-amethyst"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Ledger Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-7">
          {visibleEvents.map((event) => (
            <article
              key={event.id}
              className="flex flex-col justify-between rounded-[2rem] border border-champagne/45 bg-white/90 p-6 sm:p-8 shadow-[0_20px_55px_rgba(75,35,64,0.08)] backdrop-blur-sm"
            >
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden cameo-oval border-4 border-rosewater shadow-md">
                    <Image
                      src={event.image}
                      alt={event.imageAlt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-petal-soft/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-amethyst">
                      <Sparkles className="h-3 w-3 text-petal" />
                      {event.dayTag}
                    </span>
                    <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold text-amethyst">
                      {event.title}
                    </h3>
                    <p className="font-editorial italic text-base sm:text-lg text-mauve">
                      {event.poeticName}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-1.5 text-xs sm:text-sm text-ink/75 border-y border-champagne/25 py-3.5">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-petal shrink-0" />
                    <span>{event.dateTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-champagne shrink-0" />
                    <span>{event.venue}</span>
                  </div>
                </div>

                <p className="mt-4 text-sm text-ink/80 leading-relaxed">
                  {event.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-champagne/25 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-mauve">
                    Attire · {event.attireTitle}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    {event.swatches.map((sw) => (
                      <span
                        key={sw.name}
                        title={sw.name}
                        className="inline-flex items-center gap-1 text-[11px] text-ink/75"
                      >
                        <span
                          className="h-4 w-4 rounded-full border border-ink/15 shadow-xs"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <span className="hidden sm:inline">{sw.name}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => downloadIcs(event)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amethyst/25 bg-rosewater px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-amethyst hover:bg-amethyst hover:text-porcelain transition-colors cursor-pointer"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  Save .ICS
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
