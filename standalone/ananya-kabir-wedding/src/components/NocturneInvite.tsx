"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, Compass, MapPin } from "lucide-react";
import {
  COURTYARD_NOTES,
  LanternRsvp,
  MOSAIC_MOODS,
  MosaicMoodKey,
  STORY_CHAPTERS,
  WEDDING_META,
} from "@/data/mosaicWeddingData";
import {
  ArchitecturalDivider,
  KhatamStarMedallion,
} from "./GeometricMotifs";
import { CelebrationCompass } from "./CelebrationCompass";
import { LanternRsvpSection } from "./LanternRsvpSection";

function getCountdownParts(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function NocturneInvite({
  initialLanterns,
}: {
  initialLanterns: LanternRsvp[];
}) {
  const [heroMoodKey, setHeroMoodKey] = useState<MosaicMoodKey>("sapphire");
  const [countdown, setCountdown] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 775, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const syncCountdown = () => {
      setCountdown(getCountdownParts(WEDDING_META.muhuratIso));
    };
    syncCountdown();
    const timer = window.setInterval(syncCountdown, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const heroMood =
    MOSAIC_MOODS.find((item) => item.key === heroMoodKey) ?? MOSAIC_MOODS[0];
  const heroIsLight = heroMood.isLight;

  const heroTitleColor = heroIsLight ? "text-[#10213A]" : "text-[#F5EFE3]";
  const heroMutedColor = heroIsLight
    ? "text-[#274463]/80"
    : "text-[#DFB164]/90";
  const heroBodyColor = heroIsLight
    ? "text-[#223957]/85"
    : "text-[#E6DDD0]/85";
  const heroBorderColor = heroIsLight
    ? "border-[#274463]/30"
    : "border-[#DFB164]/35";

  return (
    <main className="min-h-screen w-full">
      {/* Subtle Fixed Translucent Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#DFB164]/20 bg-[#071324]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <a
            href="#sanctuary-hero"
            className="flex items-center gap-2.5 text-xs font-medium tracking-[0.26em] uppercase text-[#F5EFE3]"
          >
            <KhatamStarMedallion className="h-5 w-5" color="#DFB164" />
            <span className="font-display">Ananya &amp; Kabir</span>
          </a>

          <nav className="hidden items-center gap-7 text-[11px] font-medium tracking-[0.24em] uppercase text-[#E6DDD0]/80 md:flex">
            <a
              href="#family-blessings"
              className="transition-colors hover:text-[#DFB164]"
            >
              Invitation
            </a>
            <a
              href="#celebrations"
              className="transition-colors hover:text-[#DFB164]"
            >
              Celebrations
            </a>
            <a
              href="#couple-story"
              className="transition-colors hover:text-[#DFB164]"
            >
              Story
            </a>
            <a
              href="#baradari-venue"
              className="transition-colors hover:text-[#DFB164]"
            >
              Venue
            </a>
            <a
              href="#lantern-rsvp"
              className="border border-[#DFB164]/60 px-3.5 py-1.5 text-[#DFB164] transition-colors hover:bg-[#DFB164] hover:text-[#071324]"
            >
              RSVP
            </a>
          </nav>

          <a
            href="#lantern-rsvp"
            className="border border-[#DFB164]/60 px-3 py-1 text-[10px] font-medium tracking-[0.22em] uppercase text-[#DFB164] md:hidden"
          >
            RSVP
          </a>
        </div>
      </header>

      {/* SECTION 1: Continuous Mosaic Hero — Clean Two-Column Architectural Composition */}
      <section
        id="sanctuary-hero"
        className={`relative w-full py-14 sm:py-20 transition-colors duration-700 ${heroMood.surfaceClass}`}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Typographic Proclamation — Zero Overlap */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <p
                className={`text-xs font-medium tracking-[0.34em] uppercase ${heroMutedColor}`}
              >
                {WEDDING_META.invocation}
              </p>

              <p
                className={`font-editorial mt-5 text-base italic sm:text-lg ${heroBodyColor}`}
              >
                Together with their families, joyfully invite you to celebrate
                the wedding of
              </p>

              <h1
                className={`font-display mt-4 text-5xl leading-[1.08] font-medium tracking-wide sm:text-6xl lg:text-7xl ${heroTitleColor}`}
              >
                {WEDDING_META.brideFirst}
                <span
                  className={`font-editorial mx-3 text-4xl font-normal italic sm:text-5xl ${heroMutedColor}`}
                >
                  &amp;
                </span>
                {WEDDING_META.groomFirst}
              </h1>

              {/* Clean Family Lineage Hairline Split */}
              <div
                className={`mt-8 grid gap-6 border-y py-6 sm:grid-cols-2 ${heroBorderColor}`}
              >
                <div>
                  <p
                    className={`font-display text-lg font-medium ${heroTitleColor}`}
                  >
                    {WEDDING_META.brideFull}
                  </p>
                  <p className={`mt-1 text-xs leading-relaxed ${heroBodyColor}`}>
                    {WEDDING_META.brideParents}
                  </p>
                  <p
                    className={`mt-1 text-[11px] tracking-[0.24em] uppercase ${heroMutedColor}`}
                  >
                    {WEDDING_META.brideCity}
                  </p>
                </div>

                <div
                  className={`sm:border-l sm:pl-6 ${heroBorderColor}`}
                >
                  <p
                    className={`font-display text-lg font-medium ${heroTitleColor}`}
                  >
                    {WEDDING_META.groomFull}
                  </p>
                  <p className={`mt-1 text-xs leading-relaxed ${heroBodyColor}`}>
                    {WEDDING_META.groomParents}
                  </p>
                  <p
                    className={`mt-1 text-[11px] tracking-[0.24em] uppercase ${heroMutedColor}`}
                  >
                    {WEDDING_META.groomCity}
                  </p>
                </div>
              </div>

              {/* Date, Venue & Hairline Countdown */}
              <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p
                    className={`font-display text-lg tracking-wider ${heroTitleColor}`}
                  >
                    {WEDDING_META.datesShort}
                  </p>
                  <p
                    className={`mt-1 flex items-center justify-center gap-1.5 text-xs tracking-[0.18em] uppercase lg:justify-start ${heroMutedColor}`}
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {WEDDING_META.venueTitle} · Jaipur
                  </p>
                </div>

                <div
                  className={`flex items-center justify-center gap-4 border-l pl-0 sm:pl-6 ${heroBorderColor}`}
                >
                  {[
                    { val: countdown.days, lbl: "Days" },
                    { val: countdown.hours, lbl: "Hrs" },
                    { val: countdown.minutes, lbl: "Min" },
                    { val: countdown.seconds, lbl: "Sec" },
                  ].map((unit) => (
                    <div key={unit.lbl} className="text-center">
                      <div
                        className={`font-display text-xl font-semibold tabular-nums sm:text-2xl ${heroTitleColor}`}
                      >
                        {String(unit.val).padStart(2, "0")}
                      </div>
                      <div
                        className={`text-[9px] tracking-[0.25em] uppercase ${heroMutedColor}`}
                      >
                        {unit.lbl}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Links + Mosaic Swatch Switcher */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <a
                  href="#celebrations"
                  className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.26em] uppercase transition-all ${
                    heroIsLight
                      ? "bg-[#10213A] text-[#EFE8DA] hover:bg-[#1E3658]"
                      : "bg-[#DFB164] text-[#071324] hover:bg-[#EBBE74]"
                  }`}
                >
                  View Celebrations
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#lantern-rsvp"
                  className={`border px-6 py-3 text-xs font-medium tracking-[0.26em] uppercase transition-all ${heroBorderColor} ${heroTitleColor} hover:border-[#DFB164]`}
                >
                  Light a Diya &amp; RSVP
                </a>
              </div>

              {/* Swatch Tile Surface Explorer */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <span
                  className={`flex items-center gap-1.5 text-[10px] tracking-[0.28em] uppercase ${heroMutedColor}`}
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Tile Atmosphere:
                </span>
                {MOSAIC_MOODS.map((mood) => {
                  const selected = mood.key === heroMoodKey;
                  return (
                    <button
                      key={mood.key}
                      type="button"
                      onClick={() => setHeroMoodKey(mood.key)}
                      title={mood.label}
                      className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase transition-all ${
                        selected
                          ? heroIsLight
                            ? "border-[#10213A] bg-[#10213A]/10 font-semibold text-[#10213A]"
                            : "border-[#DFB164] bg-[#DFB164]/15 font-semibold text-[#DFB164]"
                          : `${heroBorderColor} ${heroBodyColor} opacity-80 hover:opacity-100`
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/30"
                        style={{ backgroundColor: mood.swatchColor }}
                      />
                      {mood.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Framed Editorial Couple Arch — Clean Uncluttered Portrait */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm lg:max-w-md">
                <div
                  className={`relative aspect-[4/5] w-full overflow-hidden mehrab-arch-frame border p-2 ${heroBorderColor}`}
                >
                  <div className="relative h-full w-full overflow-hidden mehrab-arch-frame">
                    <Image
                      src="/to-ananya-kabir-wedding/images/couple-twilight-hero.webp"
                      alt="Ananya Sen and Kabir Varma in a twilight Jaipur courtyard"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <p
                  className={`font-editorial mt-3 text-center text-xs italic ${heroMutedColor}`}
                >
                  Ananya &amp; Kabir · Shubh Vivah, Jaipur
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Poetic Invitation Note — Continuous Surface, Zero Box */}
      <section
        id="family-blessings"
        className="relative w-full mosaic-sapphire-surface py-16 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <ArchitecturalDivider label="Cordial Invitation" />

          <p className="font-editorial mt-10 text-xl leading-relaxed italic text-[#F5EFE3] sm:text-3xl sm:leading-relaxed">
            “{WEDDING_META.subtitleQuote}”
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#E6DDD0]/80 sm:text-base">
            From afternoon henna beneath teal ceramic arches to candlelit vows
            inside Amber’s stone pavilion, we invite you to celebrate three
            unhurried days of music, heirloom cuisine, and heartfelt togetherness
            with both our families.
          </p>
        </div>
      </section>

      {/* SECTION 3: Interactive 4-Celebration Compass */}
      <CelebrationCompass />

      {/* SECTION 4: Carved Alabaster Story Strip (Swatch 18 Contrast Band — Zero Cards) */}
      <section
        id="couple-story"
        className="relative w-full mosaic-limestone-surface py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ArchitecturalDivider light label="Our Journey Together" />

          <div className="mt-10 text-center">
            <p className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#274463]/75">
              Three Chapters Written in Stone &amp; Light
            </p>
            <h2 className="font-display mt-3 text-3xl font-medium tracking-wide text-[#10213A] sm:text-5xl">
              Ananya &amp; Kabir
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {STORY_CHAPTERS.map((chapter, index) => (
              <article
                key={chapter.chapter}
                className={`flex flex-col ${
                  index === 1 ? "md:translate-y-6" : ""
                }`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#274463]/35 p-1.5">
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="mt-5 border-t border-[#274463]/25 pt-4">
                  <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#274463]">
                    {chapter.chapter}
                  </p>
                  <h3 className="font-display mt-1.5 text-xl font-medium text-[#10213A]">
                    {chapter.heading}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#223957]/85">
                    {chapter.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Venue & Hospitality Etiquette — Hammered Bronze Tile Surface */}
      <section
        id="baradari-venue"
        className="relative w-full mosaic-bronze-surface py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ArchitecturalDivider label="The Heritage Grounds" />

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E09C5C]/45 p-2">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src="/to-ananya-kabir-wedding/images/venue-baradari.webp"
                    alt="The Amber Baradari and sandstone courtyard palace in Jaipur"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <p className="mt-3 text-[11px] tracking-[0.26em] uppercase text-[#E09C5C]/85">
                {WEDDING_META.venueTitle} · {WEDDING_META.venueAddress}
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.34em] uppercase text-[#E09C5C]">
                Travel &amp; Courtyard Hospitality
              </p>
              <h2 className="font-display mt-3 text-3xl font-medium text-[#F5EFE3] sm:text-4xl">
                Amber Baradari, Jaipur
              </h2>

              <div className="mt-8 divide-y divide-[#E09C5C]/25 border-y border-[#E09C5C]/25">
                {COURTYARD_NOTES.map((note) => (
                  <div key={note.label} className="py-5">
                    <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#E09C5C]">
                      {note.label}
                    </p>
                    <h3 className="font-display mt-1 text-lg text-[#F5EFE3]">
                      {note.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E6DDD0]/80">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Interactive Diya Blessing Wall & RSVP */}
      <LanternRsvpSection initialLanterns={initialLanterns} />

      {/* FOOTER */}
      <footer className="relative w-full mosaic-sapphire-surface border-t border-[#DFB164]/25 py-14 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <div className="flex justify-center">
            <KhatamStarMedallion className="h-9 w-9" color="#DFB164" />
          </div>
          <p className="font-display mt-4 text-2xl tracking-[0.2em] text-[#F5EFE3]">
            ANANYA &amp; KABIR
          </p>
          <p className="font-editorial mt-2 text-sm italic text-[#DFB164]/85">
            {WEDDING_META.datesShort} · Jaipur, Rajasthan
          </p>
          <p className="mt-4 text-[11px] tracking-[0.28em] uppercase text-[#E6DDD0]/55">
            With love from the Sen &amp; Varma Families · || शुभ विवाह ||
          </p>
        </div>
        <p className="relative z-10 mt-8 px-4 pb-6 text-center text-[11px] uppercase tracking-[0.2em] text-[#E6DDD0]/55">
          Designed with <span aria-label="love">♥</span> by{" "}
          <a href="https://aaiyeji.in" target="_blank" rel="noopener" className="underline underline-offset-4 hover:opacity-80">
            aaiyeji.in
          </a>
        </p>
      </footer>
    </main>
  );
}
