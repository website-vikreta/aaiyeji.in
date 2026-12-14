"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Heart, MapPin, Send, Sparkles } from "lucide-react";
import {
  INITIAL_STORYBOOK_BLESSINGS,
  SAPTAPADI_VOWS,
  STORYBOOK_COUPLE,
  STORYBOOK_EVENTS,
  StorybookBlessing,
  StorybookEvent,
} from "@/data/storybookData";
import EnvelopeOpener from "./EnvelopeOpener";
import AmbientMusicButton from "./AmbientMusicButton";
import {
  CeremonyMedallionIcon,
  CoupleCrestMonogram,
  LotusEmblem,
  LotusRule,
  StorybookPetals,
} from "./StorybookSvg";

function getCountdown(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function downloadCalendarIcs(ev: StorybookEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AaravAndSwanandi//ShubhMangal//EN",
    "BEGIN:VEVENT",
    `UID:${ev.id}@aaravswanandi.in`,
    "DTSTAMP:20261202T073000Z",
    `DTSTART:${ev.startIso}`,
    `DTEND:${ev.endIso}`,
    `SUMMARY:${ev.title} — ${STORYBOOK_COUPLE.groom} & ${STORYBOOK_COUPLE.bride}`,
    `DESCRIPTION:${ev.description} Attire: ${ev.attire}`,
    `LOCATION:${ev.venueArea}, ${STORYBOOK_COUPLE.venueName}, ${STORYBOOK_COUPLE.venueCity}`,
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

export default function StorybookPage() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [activeVow, setActiveVow] = useState(0);
  const [countdown, setCountdown] = useState<ReturnType<typeof getCountdown> | null>(
    null
  );

  const [blessings, setBlessings] = useState<StorybookBlessing[]>(
    INITIAL_STORYBOOK_BLESSINGS
  );
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [blessingText, setBlessingText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!opened) {
      document.body.classList.add("locked");
    } else {
      document.body.classList.remove("locked");
    }
    return () => document.body.classList.remove("locked");
  }, [opened]);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setCountdown(getCountdown(STORYBOOK_COUPLE.muhurthamIso));
    }, 0);
    const interval = setInterval(() => {
      setCountdown(getCountdown(STORYBOOK_COUPLE.muhurthamIso));
    }, 1000);
    return () => {
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal-up"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [opened]);

  useEffect(() => {
    let active = true;
    fetch("/api/rsvp?site=swanandi-aarav-wedding")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.entries)) {
          setBlessings(data.entries);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function handleRsvpSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim()) {
      setErrorMsg("Please enter your name to weave your blessing.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp?site=swanandi-aarav-wedding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          relation,
          attending,
          guests,
          blessing: blessingText,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "Unable to save right now.");
      } else {
        if (Array.isArray(data.entries)) {
          setBlessings(data.entries);
        }
        setSubmittedName(data.entry?.name || name);
        setName("");
        setRelation("");
        setBlessingText("");
      }
    } catch {
      setErrorMsg("Network pause — please try once more.");
    } finally {
      setSubmitting(false);
    }
  }

  const currentVow = SAPTAPADI_VOWS[activeVow];

  return (
    <>
      <EnvelopeOpener
        onOpened={() => {
          setOpened(true);
          setMusicOn(true);
        }}
      />

      <StorybookPetals active={opened} />

      <AmbientMusicButton
        visible={opened}
        playing={musicOn}
        onToggle={() => setMusicOn((v) => !v)}
      />

      {/* Top Floating Minimal Anchor Links */}
      <header className="sticky top-0 z-40 bg-[#FFF5E3]/85 backdrop-blur-md border-b border-[#C49238]/25">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between">
          <a
            href="#top"
            className="font-display font-bold text-base sm:text-lg text-[#881337] tracking-wide"
          >
            Aarav <span className="font-editorial italic text-[#EA580C]">&amp;</span> Swanandi
          </a>
          <nav className="hidden sm:flex items-center gap-7 text-xs uppercase tracking-[0.22em] font-semibold text-[#6E4131]">
            <a href="#blessings" className="hover:text-[#9F1239] transition-colors">
              Families
            </a>
            <a href="#wedding" className="hover:text-[#9F1239] transition-colors">
              Saptapadi
            </a>
            <a href="#celebrations" className="hover:text-[#9F1239] transition-colors">
              Celebrations
            </a>
            <a href="#venue" className="hover:text-[#9F1239] transition-colors">
              Venue
            </a>
            <a
              href="#rsvp"
              className="rounded-full bg-[#9F1239] text-[#FFF9EE] px-4 py-1.5 hover:bg-[#EA580C] transition-colors"
            >
              Ashirwad
            </a>
          </nav>
        </div>
      </header>

      <main className="w-full overflow-x-hidden" id="top">
        {/* ================= 1. HERO STORYBOOK SPLIT SPREAD ================= */}
        <section className="surface-sunlit-parchment paper-grain relative py-12 sm:py-20 px-5 sm:px-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-[3]">
            {/* Left: Seamless Illustrated Couple Arch */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[460px] aspect-[3/4]">
                <Image
                  src="/to-swanandi-aarav-wedding/images/02-hero-couple-arch.webp"
                  alt="Illustrated Marathi bride and groom beneath marigold toran arch"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top arch-illus-frame"
                />
                <div
                  className="absolute inset-0 pointer-events-none arch-illus-frame"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,245,227,0) 64%, #F8E8CC 98%)",
                  }}
                />
              </div>
            </div>

            {/* Right: Bold Display Typography & Inline Countdown (Zero Cards) */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <p className="font-devanagari text-lg sm:text-xl text-[#EA580C] font-bold">
                ॥ श्री गणेशाय नमः ॥ &nbsp;·&nbsp; शुभ मंगल
              </p>

              <p className="mt-3 text-xs uppercase tracking-[0.34em] font-bold text-[#6E4131]">
                Together with their families
              </p>

              <h1 className="mt-4 font-display font-black tracking-tight leading-[0.94] text-[#3E190E] text-[3.5rem] sm:text-[5.25rem] xl:text-[6.25rem]">
                {STORYBOOK_COUPLE.groom}
                <span className="block font-editorial italic font-semibold text-[#EA580C] text-[2.4rem] sm:text-[3.5rem] -my-1 sm:-my-2">
                  &amp;
                </span>
                <span className="text-[#881337]">{STORYBOOK_COUPLE.bride}</span>
              </h1>

              <p className="mt-6 font-editorial italic text-2xl sm:text-3xl text-[#6E4131] leading-snug">
                {STORYBOOK_COUPLE.dateLong} · {STORYBOOK_COUPLE.city}
              </p>

              {/* Open Typographic Countdown — No Cards */}
              <div className="mt-8 pt-6 border-t border-[#C49238]/40 flex flex-wrap justify-center lg:justify-start gap-7 sm:gap-10">
                {[
                  { k: "Days", v: countdown ? String(countdown.days).padStart(2, "0") : "--" },
                  { k: "Hours", v: countdown ? String(countdown.hours).padStart(2, "0") : "--" },
                  { k: "Minutes", v: countdown ? String(countdown.minutes).padStart(2, "0") : "--" },
                  { k: "Seconds", v: countdown ? String(countdown.seconds).padStart(2, "0") : "--" },
                ].map((u) => (
                  <div key={u.k}>
                    <span className="font-display font-black text-4xl sm:text-5xl text-[#9F1239] tabular-nums block leading-none">
                      {u.v}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#6E4131] mt-1.5 block">
                      {u.k}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap justify-center lg:justify-start gap-4">
                <a
                  href="#rsvp"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#EA580C] to-[#9F1239] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#FFF9EE] shadow-lg hover:scale-[1.03] transition-transform"
                >
                  <Sparkles className="w-4 h-4" />
                  Send Your Ashirwad
                </a>
                <a
                  href="#celebrations"
                  className="inline-flex items-center rounded-full border-2 border-[#9F1239]/55 px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#881337] hover:bg-[#9F1239]/10 transition-colors"
                >
                  View Celebrations
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 2. HALDI GLOW BLESSINGS & FAMILIES ================= */}
        <section
          id="blessings"
          className="surface-haldi-glow paper-grain relative py-20 sm:py-28 px-5 sm:px-10 overflow-hidden"
        >
          {/* Floating Botanical Illustration along Right Margin */}
          <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[38%] max-w-[440px] pointer-events-none opacity-90">
            <Image
              src="/to-swanandi-aarav-wedding/images/03-blessings-border.webp"
              alt="Marigold, mango leaf and diya floral border"
              fill
              sizes="440px"
              className="object-cover object-bottom mix-blend-multiply scale-[1.08]"
            />
          </div>

          <div className="max-w-5xl mx-auto relative z-[3] md:pr-[24%]">
            <div className="reveal-up">
              <LotusEmblem className="w-8 h-6 text-[#9F1239]" />
              <p className="font-devanagari text-xl sm:text-2xl text-[#9F1239] font-bold mt-3">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl text-[#3E190E] leading-tight">
                With the Blessings of{" "}
                <span className="font-editorial italic font-semibold text-[#9F1239]">
                  {STORYBOOK_COUPLE.families}
                </span>
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-10 pt-8 border-t border-[#9F1239]/25 reveal-up">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] font-bold text-[#EA580C]">
                  The Groom
                </p>
                <p className="mt-2 font-display font-black text-4xl sm:text-5xl text-[#3E190E]">
                  {STORYBOOK_COUPLE.groom}
                </p>
                <p className="mt-2 font-editorial italic text-xl text-[#6E4131]">
                  Son of {STORYBOOK_COUPLE.groomParents}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.28em] font-bold text-[#15803D]">
                  The Bride
                </p>
                <p className="mt-2 font-display font-black text-4xl sm:text-5xl text-[#3E190E]">
                  {STORYBOOK_COUPLE.bride}
                </p>
                <p className="mt-2 font-editorial italic text-xl text-[#6E4131]">
                  Daughter of {STORYBOOK_COUPLE.brideParents}
                </p>
              </div>
            </div>

            <p className="mt-10 font-editorial italic text-2xl sm:text-3xl text-[#3E190E]/90 max-w-2xl leading-relaxed reveal-up">
              {STORYBOOK_COUPLE.quote}
            </p>
          </div>
        </section>

        {/* ================= 3. KUMKUM CRIMSON MUHURTHAM & SAPTAPADI ================= */}
        <section
          id="wedding"
          className="surface-kumkum-crimson text-[#FFF9EE] py-20 sm:py-28 px-5 sm:px-10 relative overflow-hidden"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Circular Kolam & Diya Ritual Illustration */}
            <div className="lg:col-span-5 flex justify-center reveal-up">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full p-2.5 ring-2 ring-[#FACC15]/60 shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    src="/to-swanandi-aarav-wedding/images/04-kolam-ritual.webp"
                    alt="Vibrant rangoli kolam and brass diyas wedding ritual illustration"
                    fill
                    sizes="384px"
                    className="object-cover scale-[1.09]"
                  />
                </div>
              </div>
            </div>

            {/* Right: Bold Muhurtham + Interactive 7 Saptapadi Steps (Zero Cards) */}
            <div className="lg:col-span-7 text-center lg:text-left reveal-up">
              <p className="text-xs uppercase tracking-[0.32em] font-bold text-[#FDE047]">
                Subha Muhurtham &amp; Saptapadi
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl text-[#FFF9EE] leading-none">
                Seven Sacred Steps
              </h2>
              <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#FEF08A]">
                {STORYBOOK_COUPLE.dateLong} · {STORYBOOK_COUPLE.timeLong}
              </p>

              {/* Interactive Saptapadi Step Selector */}
              <div className="mt-9">
                <p className="text-xs uppercase tracking-[0.24em] text-[#FEF3C7]/80 mb-3">
                  Tap each sacred step around Agni:
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                  {SAPTAPADI_VOWS.map((vow, idx) => {
                    const selected = activeVow === idx;
                    return (
                      <button
                        key={vow.step}
                        type="button"
                        onClick={() => setActiveVow(idx)}
                        className={`w-11 h-11 rounded-full font-display font-bold text-sm transition-all cursor-pointer ${
                          selected
                            ? "bg-[#FACC15] text-[#2C100B] scale-110 shadow-[0_0_24px_rgba(250,204,21,0.65)]"
                            : "border border-[#FDE047]/45 text-[#FFF9EE] hover:bg-[#FFF9EE]/12"
                        }`}
                      >
                        0{vow.step}
                      </button>
                    );
                  })}
                </div>

                {/* Open Editorial Vow Display */}
                <div className="mt-7 pt-6 border-t border-[#FDE047]/30">
                  <p className="font-devanagari text-lg sm:text-xl text-[#FDE047]">
                    {currentVow.sanskrit}
                  </p>
                  <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#FFF9EE]">
                    Step {currentVow.step}: {currentVow.title}
                  </h3>
                  <p className="mt-2 font-editorial italic text-xl sm:text-2xl text-[#FEF3C7]/90 leading-relaxed max-w-2xl">
                    {currentVow.meaning}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 4. SUNSET PHERAS MANDAP SPREAD ================= */}
        <section className="surface-sunlit-parchment paper-grain py-20 sm:py-24 px-5 sm:px-10 relative">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-[3]">
            <div className="lg:col-span-6 lg:order-2 flex justify-center reveal-up">
              <div className="relative w-full max-w-[460px] aspect-[3/4] arch-illus-frame overflow-hidden shadow-[0_24px_65px_rgba(127,29,29,0.22)]">
                <Image
                  src="/to-swanandi-aarav-wedding/images/05-mandap-sunset.webp"
                  alt="Bride and groom taking Saptapadi pheras beneath sunset marigold mandapam"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover scale-[1.07]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1 text-center lg:text-left reveal-up">
              <p className="font-devanagari text-lg text-[#EA580C] font-bold">
                ॥ मांगल्य तन्तुनानेन ॥
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl text-[#3E190E] leading-[1.04]">
                Golden Hour Pheras{" "}
                <span className="font-editorial italic font-semibold text-[#881337]">
                  Beneath Marigolds
                </span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#6E4131] leading-relaxed max-w-xl mx-auto lg:mx-0">
                As temple bells chime and the Mangalashtak chorus rises, the silk Antarpat lowers and two families unite in song, saffron, and jasmine.
              </p>
              <LotusRule className="mt-7 lg:justify-start" />
            </div>
          </div>
        </section>

        {/* ================= 5. CELEBRATIONS (OPEN 2-COLUMN GRID, ZERO CARDS) ================= */}
        <section
          id="celebrations"
          className="relative bg-[#F6E5CC] paper-grain py-20 sm:py-28 px-5 sm:px-10 overflow-hidden"
        >
          {/* Edge Floral Artwork */}
          <div className="absolute inset-0 pointer-events-none opacity-85">
            <Image
              src="/to-swanandi-aarav-wedding/images/06-celebrations-floral.webp"
              alt="Haldi, marigold and mango leaf floral celebration borders"
              fill
              sizes="100vw"
              className="object-cover object-bottom mix-blend-multiply"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(62% 55% at 50% 46%, rgba(246,229,204,0.92), rgba(246,229,204,0.4) 75%, rgba(246,229,204,0) 100%)",
              }}
            />
          </div>

          <div className="max-w-5xl mx-auto relative z-[3]">
            <div className="text-center reveal-up">
              <p className="font-devanagari text-lg text-[#9F1239] font-bold">
                ॥ उत्सव कार्यक्रम ॥
              </p>
              <h2 className="mt-1 font-display font-black text-4xl sm:text-6xl text-[#3E190E]">
                Our Shubh Vivah Celebrations
              </h2>
              <LotusRule className="mt-4" />
            </div>

            {/* Open Typographic Rows — ZERO CARDS */}
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
              {STORYBOOK_EVENTS.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-start gap-5 pt-6 border-t border-[#C49238]/40 reveal-up"
                >
                  <CeremonyMedallionIcon motif={ev.motif} color={ev.accentColor} />
                  <div className="min-w-0 flex-1">
                    <p
                      className="font-devanagari text-sm font-bold"
                      style={{ color: ev.accentColor }}
                    >
                      {ev.marathiTag}
                    </p>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-[#3E190E] leading-tight mt-0.5">
                      {ev.title}
                    </h3>
                    <p className="text-sm font-bold text-[#881337] mt-1">
                      {ev.dateLabel} · {ev.timeLabel}
                    </p>
                    <p className="mt-2 text-sm sm:text-base text-[#6E4131] leading-relaxed">
                      {ev.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2">
                        {ev.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="w-3.5 h-3.5 rounded-full ring-1 ring-[#3E190E]/20"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                        <span className="font-editorial italic text-sm text-[#6E4131]">
                          {ev.attire}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => downloadCalendarIcs(ev)}
                        className="text-xs uppercase tracking-[0.2em] font-bold text-[#9F1239] border-b border-[#9F1239]/50 hover:text-[#EA580C] cursor-pointer bg-transparent"
                      >
                        + Calendar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 6. MANGO-LEAF EMERALD VENUE SPREAD ================= */}
        <section
          id="venue"
          className="surface-mango-emerald text-[#FFF9EE] py-20 sm:py-28 px-5 sm:px-10 relative overflow-hidden"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex justify-center reveal-up">
              <div className="relative w-full max-w-[460px] aspect-[3/4] arch-illus-frame overflow-hidden ring-2 ring-[#FACC15]/50 shadow-[0_24px_65px_rgba(0,0,0,0.45)]">
                <Image
                  src="/to-swanandi-aarav-wedding/images/07-venue-lawns.webp"
                  alt="Twilight heritage courtyard lawn with fairy lights and marigold archway"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-bottom"
                />
              </div>
            </div>

            <div className="lg:col-span-6 text-center lg:text-left reveal-up">
              <p className="text-xs uppercase tracking-[0.32em] font-bold text-[#FDE047]">
                The Celebration Venue
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl leading-[1.06]">
                {STORYBOOK_COUPLE.venueName}
              </h2>
              <p className="mt-2 font-editorial italic text-2xl text-[#FEF08A]">
                {STORYBOOK_COUPLE.venueCity}
              </p>
              <p className="mt-5 text-base sm:text-lg text-[#FFF9EE]/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {STORYBOOK_COUPLE.venueNote}
              </p>

              <div className="mt-7 pt-6 border-t border-[#FDE047]/25 space-y-2 text-sm text-[#FEF3C7]/85">
                <p>✈ 35 mins from Pune International Airport (PNQ)</p>
                <p>🚗 Valet hospitality &amp; family shuttle service from Deccan &amp; Kothrud</p>
              </div>

              <a
                href={STORYBOOK_COUPLE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#FACC15] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#2C100B] shadow-lg hover:bg-[#FEF08A] transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Open Pune Location
              </a>
            </div>
          </div>
        </section>

        {/* ================= 7. BORDERLESS ASHIRWAD RSVP & CLOSING CREST ================= */}
        <section
          id="rsvp"
          className="surface-sunlit-parchment paper-grain py-20 sm:py-28 px-5 sm:px-10 relative"
        >
          <div className="max-w-4xl mx-auto relative z-[3]">
            <div className="text-center reveal-up">
              <LotusEmblem className="w-8 h-6 mx-auto text-[#881337]" />
              <p className="mt-3 text-xs uppercase tracking-[0.32em] font-bold text-[#EA580C]">
                Ashirwad &amp; Presence
              </p>
              <h2 className="mt-2 font-display font-black text-4xl sm:text-6xl text-[#3E190E]">
                Share Your Blessings
              </h2>
            </div>

            <form
              onSubmit={handleRsvpSubmit}
              className="mt-12 space-y-7 max-w-2xl mx-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name *"
                  className="w-full bg-transparent border-b-2 border-[#C49238]/55 focus:border-[#9F1239] py-3 text-lg text-[#3E190E] placeholder:text-[#6E4131]/55 focus:outline-none"
                />
                <input
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="Family / City (e.g. Pune)"
                  className="w-full bg-transparent border-b-2 border-[#C49238]/55 focus:border-[#9F1239] py-3 text-lg text-[#3E190E] placeholder:text-[#6E4131]/55 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                      attending === "yes"
                        ? "bg-[#15803D] text-[#FFF9EE]"
                        : "border border-[#C49238] text-[#3E190E]"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    Joyfully Attending
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                      attending === "no"
                        ? "bg-[#9F1239] text-[#FFF9EE]"
                        : "border border-[#C49238] text-[#3E190E]"
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5" />
                    Blessings from Afar
                  </button>
                </div>

                {attending === "yes" && (
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    aria-label="Number of guests"
                    className="bg-transparent border-b-2 border-[#C49238]/55 py-2 text-base font-semibold text-[#3E190E] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <textarea
                rows={2}
                value={blessingText}
                onChange={(e) => setBlessingText(e.target.value)}
                placeholder="Write a warm blessing for Aarav & Swanandi..."
                className="w-full bg-transparent border-b-2 border-[#C49238]/55 focus:border-[#9F1239] py-3 text-lg text-[#3E190E] placeholder:text-[#6E4131]/55 focus:outline-none resize-none"
              />

              {errorMsg && <p className="text-sm font-semibold text-[#9F1239]">{errorMsg}</p>}
              {submittedName && (
                <p className="font-editorial italic text-2xl text-[#15803D] text-center">
                  Dhanyawad, {submittedName}! Your Ashirwad is woven into the scroll below.
                </p>
              )}

              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#EA580C] to-[#9F1239] px-9 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#FFF9EE] shadow-lg cursor-pointer disabled:opacity-60 hover:scale-[1.03] transition-transform"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Sending..." : "Send Ashirwad & Confirm"}
                </button>
              </div>
            </form>

            {/* Open Blessings List (Zero Cards) */}
            <div className="mt-16 max-w-2xl mx-auto divide-y divide-[#C49238]/35 text-center">
              {blessings.map((item) => (
                <div key={item.id} className="py-6">
                  <p className="font-editorial italic text-xl sm:text-2xl text-[#3E190E] leading-relaxed">
                    &ldquo;{item.blessing}&rdquo;
                  </p>
                  <p className="text-xs uppercase tracking-[0.24em] font-bold text-[#9F1239] mt-2">
                    — {item.name} · {item.relation}
                  </p>
                </div>
              ))}
            </div>

            {/* Closing Floral Crest */}
            <div className="mt-20 pt-12 border-t border-[#C49238]/35 text-center">
              <CoupleCrestMonogram />
              <p className="mt-5 font-editorial italic text-3xl sm:text-4xl text-[#3E190E]">
                We can&rsquo;t wait to celebrate with you.
              </p>
              <p className="mt-2 font-display font-black text-3xl sm:text-5xl text-[#881337]">
                {STORYBOOK_COUPLE.groom} &amp; {STORYBOOK_COUPLE.bride}
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.28em] font-bold text-[#6E4131]">
                With love, the {STORYBOOK_COUPLE.families} families ·{" "}
                <span className="font-devanagari text-[#9F1239]">॥ शुभमस्तु ॥</span>
              </p>
              <p className="relative z-10 mt-8 px-4 pb-6 text-center text-[11px] uppercase tracking-[0.2em] text-[#6E4131]">
                Designed with <span aria-label="love">♥</span> by{" "}
                <a href="https://aaiyeji.in" target="_blank" rel="noopener" className="underline underline-offset-4 hover:opacity-80">
                  aaiyeji.in
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
