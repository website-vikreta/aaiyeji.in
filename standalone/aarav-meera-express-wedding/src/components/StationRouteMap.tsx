"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { CalendarPlus, Clock, MapPin, Sparkles, TrainFront } from "lucide-react";
import { railwayData } from "@/data/railway";
import { downloadStationICS } from "@/lib/calendar";
import { cn } from "@/lib/utils";

/**
 * Interactive Railway Route Map with 4 Wedding Stations:
 * Clicking a station smoothly animates a miniature brass locomotive along the track
 * and opens that station's vintage railway ticket & event panel.
 */
export function StationRouteMap() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = railwayData.stations[activeIdx];

  return (
    <section
      id="stations"
      className="aged-paper relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sign text-xs font-semibold uppercase tracking-[0.34em] text-rust">
            The Route Map · Four Stations
          </p>
          <h2 className="mt-2 font-serif text-4xl font-bold text-rail-forest sm:text-5xl">
            Every Event Is a Station
          </h2>
          <p className="mt-3 font-serif text-base italic text-rail/80 sm:text-lg">
            Select any stop along the route to move The Love Express and inspect your ticket
          </p>
        </div>

        {/* Interactive Horizontal Railway Line & Travelling Miniature Train */}
        <div className="relative mx-auto mt-14 max-w-5xl px-2 sm:px-6">
          {/* Desktop / Tablet Track */}
          <div className="relative hidden pt-10 sm:block">
            <div className="rail-track-sleepers absolute inset-x-8 top-[54px] h-3 rounded" aria-hidden="true" />
            <div className="absolute inset-x-8 top-[58px] h-1 bg-rail/25" aria-hidden="true" />
            {/* Animated completed track progress */}
            <m.div
              className="absolute left-8 top-[58px] h-1 bg-rust"
              initial={false}
              animate={{ width: `calc(${active.progressPct}% - ${(active.progressPct / 100) * 64}px + 0px)` }}
              transition={{ type: "spring", stiffness: 120, damping: 22 }}
            />

            {/* Travelling Brass Locomotive Icon */}
            <m.div
              className="pointer-events-none absolute top-0 z-20 -translate-x-1/2"
              initial={false}
              animate={{ left: `calc(32px + (100% - 64px) * ${activeIdx / 3})` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-brass bg-rust text-cream shadow-lg animate-chug-slow">
                <TrainFront className="h-5 w-5" />
              </div>
            </m.div>

            {/* 4 Station Stops */}
            <div className="relative z-10 grid grid-cols-4">
              {railwayData.stations.map((st, i) => {
                const selected = i === activeIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className="group flex flex-col items-center text-center focus:outline-none"
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border-2 transition duration-300",
                        selected
                          ? "scale-125 border-cream shadow-md"
                          : "border-rail/50 bg-cream group-hover:scale-110"
                      )}
                      style={selected ? { backgroundColor: st.accentHex } : undefined}
                    >
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full",
                          selected ? "bg-cream" : "bg-rail/60"
                        )}
                      />
                    </span>
                    <span className="mt-4 font-sign text-[10px] font-bold uppercase tracking-[0.24em] text-brass-deep">
                      {st.stopNo}
                    </span>
                    <span
                      className={cn(
                        "mt-1 font-serif text-lg font-bold transition",
                        selected ? "text-rail-forest" : "text-rail/65 group-hover:text-rail-forest"
                      )}
                    >
                      {st.title}
                    </span>
                    <span className="font-sign text-[10px] uppercase tracking-[0.18em] text-rust">
                      {st.code} · {st.platform}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Vertical-Friendly Station Selector */}
          <div className="grid grid-cols-2 gap-2.5 sm:hidden" role="tablist" aria-label="Wedding stations">
            {railwayData.stations.map((st, i) => {
              const selected = i === activeIdx;
              return (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(i)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl border-2 px-3 py-3 text-left transition",
                    selected
                      ? "border-brass bg-rail-forest text-cream shadow-md"
                      : "border-rail/25 bg-cream text-rail-forest"
                  )}
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-cream"
                    style={{ backgroundColor: st.accentHex }}
                  />
                  <div className="min-w-0">
                    <span className={cn("block font-sign text-[9px] uppercase tracking-[0.2em]", selected ? "text-brass-bright" : "text-rust")}>
                      {st.stopNo}
                    </span>
                    <span className="block truncate font-serif text-sm font-bold">
                      {st.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Station Ticket & Info Panel */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <m.article
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 overflow-hidden rounded-2xl border-2 border-brass/70 bg-cream shadow-[0_24px_60px_-24px_rgba(20,46,38,0.28)] lg:grid-cols-12"
            >
              {/* Station Artwork Photo */}
              <div className="relative min-h-[250px] overflow-hidden lg:col-span-6">
                <img
                  src={active.image}
                  alt={active.title}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-rail-forest/85 via-transparent to-transparent"
                />
                <div className="absolute left-5 top-5 rounded-full px-3.5 py-1 font-sign text-[10px] font-bold uppercase tracking-[0.24em] text-cream shadow" style={{ backgroundColor: active.accentHex }}>
                  {active.stopNo} · {active.platform}
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-cream">
                  <p className="font-sign text-[11px] uppercase tracking-[0.26em] text-brass-bright">
                    {active.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
                    {active.title}
                  </h3>
                </div>
              </div>

              {/* Station Details + Authentic Cutout Ticket */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-rail/20 pb-4">
                    <div>
                      <span className="font-sign text-[10px] font-bold uppercase tracking-[0.28em] text-rust">
                        Station Code · {active.code}
                      </span>
                      <p className="font-serif text-xl font-bold text-rail-forest">
                        {active.date}
                      </p>
                    </div>
                    <img
                      src={active.ticketArt}
                      alt=""
                      aria-hidden="true"
                      className="hidden h-14 w-auto object-contain drop-shadow sm:block"
                    />
                  </div>

                  <p className="mt-5 font-sans text-sm leading-[1.8] text-rail-forest/85 sm:text-[15px]">
                    {active.description}
                  </p>

                  <dl className="mt-6 space-y-3 font-sans text-xs text-rail-forest">
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 shrink-0 text-rust" />
                      <span>{active.time}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 shrink-0 text-rust" />
                      <span>
                        {active.venue} · {railwayData.destination.venue}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Sparkles className="h-4 w-4 shrink-0 text-rust" />
                      <span>{active.dressCode}</span>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-rail/20 pt-5">
                  <button
                    type="button"
                    onClick={() => downloadStationICS(active)}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-rail bg-rail px-5 py-2.5 font-sign text-xs font-semibold uppercase tracking-[0.22em] text-cream transition hover:bg-rust hover:border-rust"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    <span>Save Stop</span>
                  </button>
                  <a
                    href="#rsvp"
                    className="rail-link font-sign text-xs font-semibold uppercase tracking-[0.22em] text-rust"
                  >
                    Reserve Seat →
                  </a>
                </div>
              </div>
            </m.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
