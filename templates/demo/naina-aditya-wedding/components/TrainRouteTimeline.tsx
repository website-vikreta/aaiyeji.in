"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CalendarPlus, Train } from "lucide-react";
import { EXPRESS_INFO, TRAIN_STATIONS, TrainStation } from "../data/filmyWeddingData";

function downloadStationIcs(s: TrainStation) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Naina & Aditya Wedding//EN",
    "BEGIN:VEVENT",
    `UID:station-${s.stop}-naina-aditya@udaipur`,
    `DTSTART:${s.isoStart}`,
    `DTEND:${s.isoEnd}`,
    `SUMMARY:${s.stationName} — Naina & Aditya`,
    `LOCATION:${s.platformVenue}, ${EXPRESS_INFO.venue}, ${EXPRESS_INFO.city}`,
    `DESCRIPTION:${s.dialogue} Dress code: ${s.costumeCode}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `naina-aditya-ceremony-${s.stop}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function TrainRouteTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const station = TRAIN_STATIONS[activeIndex];

  return (
    <div className="space-y-12">
      {/* Open Railway Track Directly on Continuous Background (No Box) */}
      <div className="relative pt-8 pb-2">
        <div className="relative h-1.5 w-full rounded-full bg-marquee-gold/25">
          <div
            className="h-full rounded-full bg-poster-red transition-all duration-500"
            style={{
              width: `${((activeIndex + 0.5) / TRAIN_STATIONS.length) * 100}%`,
            }}
          />

          <div
            className="absolute -top-7 -translate-x-1/2 transition-all duration-500 animate-chug"
            style={{
              left: `${((activeIndex + 0.5) / TRAIN_STATIONS.length) * 100}%`,
            }}
          >
            <div className="flex items-center gap-1 rounded-full bg-poster-red px-3 py-1 text-cinema-cream shadow-md">
              <Train className="h-3.5 w-3.5" />
              <span className="font-ticket text-[10px] font-bold">
                {station.stop}
              </span>
            </div>
          </div>
        </div>

        {/* Open Horizontal Chapter Tabs (Borderless Underline Style) */}
        <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-6 border-b border-marquee-gold/30 pb-6">
          {TRAIN_STATIONS.map((s, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={s.stop}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left transition pb-2 border-b-2 ${
                  active
                    ? "border-poster-red text-midnight-reel"
                    : "border-transparent text-reel-muted hover:text-midnight-reel"
                }`}
              >
                <div className="flex items-center gap-2 font-ticket text-[10px] font-bold uppercase tracking-wider">
                  <span
                    className={
                      active ? "text-poster-red" : "text-marquee-gold"
                    }
                  >
                    {s.stop}
                  </span>
                  <span>·</span>
                  <span>{s.day}</span>
                </div>
                <p className="mt-1 font-poster text-xl sm:text-2xl leading-tight">
                  {s.stationName}
                </p>
                <p className="mt-0.5 text-xs italic opacity-80">{s.time}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cardless Open Two-Column Celebration Display */}
      <div
        key={station.stop}
        className="grid items-center gap-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-[0_22px_55px_rgba(66,18,35,0.16)]">
            <Image
              src={station.image}
              alt={station.stationName}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <span
              className="absolute top-4 left-4 rounded-full px-3.5 py-1 font-ticket text-[10px] font-bold uppercase shadow"
              style={{
                backgroundColor: station.badgeHex,
                color: station.badgeHex === "#F2B705" ? "#2B1518" : "#FBF4E6",
              }}
            >
              {station.coach}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rail-mint">
            {station.day} · {station.time} · {station.platformVenue}
          </p>

          <div>
            <p className="text-sm italic font-medium text-poster-red">
              {station.songTagline}
            </p>
            <h3 className="mt-1 font-poster text-4xl sm:text-5xl text-midnight-reel">
              {station.stationName}
            </h3>
          </div>

          <p className="text-base leading-relaxed text-reel-muted">
            {station.dialogue}
          </p>

          <div className="space-y-1.5 border-l-2 border-marquee-gold/75 pl-4 text-sm">
            <p>
              <span className="font-semibold text-rail-mint">Attire:</span>{" "}
              {station.costumeCode}
            </p>
            <p>
              <span className="font-semibold text-poster-red">
                Festive Treats:
              </span>{" "}
              {station.snackStop}
            </p>
          </div>

          <button
            type="button"
            onClick={() => downloadStationIcs(station)}
            className="inline-flex items-center gap-2 rounded-full border border-midnight-reel/35 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-midnight-reel transition hover:bg-poster-red hover:text-cinema-cream hover:border-poster-red"
          >
            <CalendarPlus className="h-4 w-4" />
            Save Celebration to Calendar
          </button>
        </div>
      </div>
    </div>
  );
}
