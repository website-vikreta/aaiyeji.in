"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";
import {
  CELEBRATIONS,
  MOSAIC_MOODS,
  MosaicMoodKey,
} from "../data/mosaicWeddingData";
import { ArchitecturalDivider } from "./GeometricMotifs";

export function CelebrationCompass() {
  const [activeId, setActiveId] = useState<string>(CELEBRATIONS[0].id);

  const active =
    CELEBRATIONS.find((item) => item.id === activeId) ?? CELEBRATIONS[0];
  const activeMood =
    MOSAIC_MOODS.find((m) => m.key === active.moodKey) ?? MOSAIC_MOODS[0];
  const isLight = activeMood.isLight;

  const headingText = isLight ? "text-[#10213A]" : "text-[#F5EFE3]";
  const bodyText = isLight ? "text-[#223957]/85" : "text-[#E6DDD0]/85";
  const mutedText = isLight ? "text-[#274463]/70" : "text-[#DFB164]/85";
  const borderColor = isLight
    ? "border-[#274463]/25"
    : "border-[#DFB164]/30";

  return (
    <section
      id="celebrations"
      className={`relative w-full py-20 sm:py-28 transition-colors duration-700 ${activeMood.surfaceClass}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ArchitecturalDivider light={isLight} label="Three Winter Days" />

        <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p
              className={`text-[11px] font-medium tracking-[0.35em] uppercase ${mutedText}`}
            >
              Courtyard Schedule & Attire Compass
            </p>
            <h2
              className={`font-display mt-3 text-3xl font-medium tracking-wide sm:text-5xl ${headingText}`}
            >
              Four Sacred Gatherings
            </h2>
          </div>
          <p className={`font-editorial max-w-md text-base italic ${bodyText}`}>
            Select any gathering below to shift the architectural tile surface
            and reveal its courtyard timing, dress palette, and venue notes.
          </p>
        </div>

        {/* Hairline Architectural Tabs (Cardless) */}
        <div
          className={`mt-10 grid grid-cols-2 border-y sm:grid-cols-4 ${borderColor}`}
        >
          {CELEBRATIONS.map((ceremony, idx) => {
            const selected = ceremony.id === active.id;
            return (
              <button
                key={ceremony.id}
                type="button"
                onClick={() => setActiveId(ceremony.id)}
                className={`group relative flex flex-col items-start px-4 py-4 text-left transition-all sm:px-6 sm:py-5 ${
                  idx < 3 ? `sm:border-r ${borderColor}` : ""
                } ${idx % 2 === 0 ? `border-r sm:border-r ${borderColor}` : ""} ${
                  idx < 2 ? `border-b sm:border-b-0 ${borderColor}` : ""
                } ${
                  selected
                    ? isLight
                      ? "bg-[#274463]/10"
                      : "bg-[#DFB164]/12"
                    : "hover:bg-white/[0.04]"
                }`}
              >
                <span
                  className={`text-[10px] font-medium tracking-[0.28em] uppercase ${mutedText}`}
                >
                  {ceremony.indexLabel}
                </span>
                <span
                  className={`font-display mt-1 text-base font-medium sm:text-lg ${headingText}`}
                >
                  {ceremony.title}
                </span>
                <span className={`mt-1 text-xs ${bodyText}`}>
                  {ceremony.timeText}
                </span>
                {selected ? (
                  <span
                    className={`absolute right-4 bottom-0 left-4 h-0.5 ${
                      isLight ? "bg-[#274463]" : "bg-[#DFB164]"
                    }`}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Active Celebration Editorial Split — Zero Overlap */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md">
              <div
                className={`relative aspect-[4/5] w-full overflow-hidden mehrab-arch-frame border ${
                  isLight ? "border-[#274463]/45" : "border-[#DFB164]/50"
                }`}
              >
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-all duration-700"
                />
              </div>
              <p
                className={`mt-3 text-center text-[11px] tracking-[0.26em] uppercase ${mutedText}`}
              >
                {active.courtyard} · Tile: {activeMood.subtitle}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p
              className={`text-xs font-medium tracking-[0.32em] uppercase ${mutedText}`}
            >
              {active.indexLabel} · {active.sanskritSub}
            </p>
            <h3
              className={`font-display mt-3 text-3xl font-medium sm:text-4xl ${headingText}`}
            >
              {active.title}
            </h3>

            <p
              className={`font-editorial mt-5 text-lg leading-relaxed italic sm:text-xl ${bodyText}`}
            >
              “{active.poeticNote}”
            </p>
            <p className={`mt-4 text-sm leading-relaxed sm:text-base ${bodyText}`}>
              {active.details}
            </p>

            {/* Clean Hairline Metadata Table */}
            <div className={`mt-8 divide-y border-y ${borderColor}`}>
              <div className="flex flex-wrap items-center gap-3 py-3.5 text-sm">
                <Calendar
                  className={`h-4 w-4 shrink-0 ${mutedText}`}
                  aria-hidden="true"
                />
                <span className={`font-medium ${headingText}`}>
                  {active.dateText}
                </span>
                <span className={`mx-1 ${mutedText}`}>·</span>
                <Clock
                  className={`h-4 w-4 shrink-0 ${mutedText}`}
                  aria-hidden="true"
                />
                <span className={bodyText}>{active.timeText}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 py-3.5 text-sm">
                <MapPin
                  className={`h-4 w-4 shrink-0 ${mutedText}`}
                  aria-hidden="true"
                />
                <span className={`font-medium ${headingText}`}>
                  {active.courtyard}
                </span>
                <span className={`text-xs ${bodyText}`}>
                  (The Amber Baradari, Jaipur)
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm">
                <div className="flex items-center gap-3">
                  <Sparkles
                    className={`h-4 w-4 shrink-0 ${mutedText}`}
                    aria-hidden="true"
                  />
                  <div>
                    <span className={`text-xs tracking-[0.2em] uppercase ${mutedText}`}>
                      Dress Palette:{" "}
                    </span>
                    <span className={`font-medium ${headingText}`}>
                      {active.attire}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {active.attireSwatches.map((swatch) => (
                    <span
                      key={swatch.name}
                      title={swatch.name}
                      className={`h-5 w-5 rounded-full border ${
                        isLight ? "border-[#10213A]/25" : "border-white/30"
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Mood Indicator */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {(["peacock", "sapphire", "limestone", "bronze"] as MosaicMoodKey[]).map(
                (k) => {
                  const ev = CELEBRATIONS.find((c) => c.moodKey === k);
                  const moodObj = MOSAIC_MOODS.find((m) => m.key === k);
                  if (!ev || !moodObj) return null;
                  const isCurrent = ev.id === active.id;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setActiveId(ev.id)}
                      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase transition-all ${
                        isCurrent
                          ? isLight
                            ? "border-[#10213A] bg-[#10213A] text-[#EFE8DA]"
                            : "border-[#DFB164] bg-[#DFB164] text-[#071324]"
                          : `${borderColor} ${bodyText} hover:border-[#DFB164]`
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-white/30"
                        style={{ backgroundColor: moodObj.swatchColor }}
                      />
                      {moodObj.label}
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
