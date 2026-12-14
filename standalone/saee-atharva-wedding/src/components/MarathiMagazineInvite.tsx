"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarPlus, Check, MapPin, Share2 } from "lucide-react";
import RevealBlock from "./RevealBlock";
import UkhaneDeck from "./UkhaneDeck";
import BananaLeafPangat from "./BananaLeafPangat";
import AkshataPassCard from "./AkshataPassCard";
import {
  INITIAL_RSVPS,
  MARATHI_INVITE,
  MARATHI_RITUALS,
  MarathiRitual,
  RsvpEntry,
  WARDROBE_PALETTE,
} from "@/data/marathiWeddingData";

function computeCountdown(iso: string) {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function downloadRitualIcs(r: MarathiRitual) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Saee & Atharva Marathi Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${r.code}-saee-atharva@pune`,
    `DTSTART:${r.isoStart}`,
    `DTEND:${r.isoEnd}`,
    `SUMMARY:${r.title} — Saee & Atharva`,
    `LOCATION:${r.location}, ${MARATHI_INVITE.venue}, ${MARATHI_INVITE.city}`,
    `DESCRIPTION:${r.description} Wardrobe: ${r.wardrobe}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `saee-atharva-${r.code}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

function WavyBandEdge({
  fillColor,
  flip = false,
}: {
  fillColor: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 block"
      >
        <path
          d="M0,36 C180,72 360,0 540,36 C720,72 900,0 1080,36 C1260,72 1350,18 1440,36 L1440,72 L0,72 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}

export default function MarathiMagazineInvite({
  guestName,
}: {
  guestName: string;
}) {
  const [countdown, setCountdown] = useState({
    days: 378,
    hours: 8,
    mins: 15,
    secs: 0,
  });
  const [copiedShare, setCopiedShare] = useState(false);

  const [entries, setEntries] = useState<RsvpEntry[]>(INITIAL_RSVPS);
  const [name, setName] = useState(
    guestName === "Respected Guest" ? "" : guestName
  );
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [dietary, setDietary] = useState("Traditional Pure Veg");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const t0 = window.setTimeout(
      () => setCountdown(computeCountdown(MARATHI_INVITE.targetISO)),
      0
    );
    const interval = window.setInterval(
      () => setCountdown(computeCountdown(MARATHI_INVITE.targetISO)),
      1000
    );
    return () => {
      window.clearTimeout(t0);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    fetch("/api/rsvp?site=saee-atharva-wedding")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && Array.isArray(data?.entries)) {
          setEntries(data.entries);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const handleRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || !name.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/rsvp?site=saee-atharva-wedding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attending,
          guests,
          dietary,
          note: note.trim(),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.entries)) setEntries(data.entries);
      }
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  const dials = [
    { label: "Days", value: String(countdown.days) },
    { label: "Hrs", value: String(countdown.hours).padStart(2, "0") },
    { label: "Min", value: String(countdown.mins).padStart(2, "0") },
    { label: "Sec", value: String(countdown.secs).padStart(2, "0") },
  ];

  return (
    <div className="bg-kesari-sun text-espresso-ink">
      {/* Floating Satin Pill Navigation Strip */}
      <nav className="sticky top-3 z-30 mx-auto max-w-3xl px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-full border border-zari-amber/50 bg-honey-ivory/90 px-5 py-2.5 backdrop-blur-md shadow-[0_10px_30px_rgba(92,11,43,0.08)] text-[11px] font-semibold uppercase tracking-[0.18em] text-rani-magenta">
          <span className="font-marathi text-xs tracking-normal text-tangerine">
            {MARATHI_INVITE.invocation}
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[10px] sm:text-[11px] text-espresso-ink">
            <a href="#timeline" className="hover:text-rani-magenta transition">
              Celebrations
            </a>
            <a href="#traditions" className="hover:text-rani-magenta transition">
              Ukhane &amp; Pangat
            </a>
            <a href="#wardrobe" className="hover:text-rani-magenta transition">
              Wardrobe
            </a>
            <a
              href="#rsvp"
              className="rounded-full bg-rani-magenta px-3.5 py-1 text-honey-ivory hover:bg-rani-deep transition"
            >
              RSVP
            </a>
          </div>
        </div>
      </nav>

      {/* Editorial Sunlit Centerpiece Hero (Scalloped Medallion + Overlapping Couple Portrait) */}
      <section className="relative overflow-hidden px-4 sm:px-8 pt-10 pb-14">
        <div className="mx-auto max-w-6xl text-center">
          <p className="font-marathi text-lg sm:text-xl text-tangerine tracking-wide">
            सस्नेह निमंत्रण · Dear {guestName}
          </p>

          <h1 className="mt-3 font-serif text-7xl sm:text-9xl lg:text-[9.25rem] font-semibold tracking-tight text-rani-magenta leading-[0.9]">
            {MARATHI_INVITE.brideFirst}{" "}
            <span className="font-script text-7xl sm:text-9xl font-normal text-gold-couture align-middle">
              &amp;
            </span>{" "}
            {MARATHI_INVITE.groomFirst}
          </h1>

          {/* Crystal-Clear Parent Lineage Side-by-Side Ribbon */}
          <div className="mt-7 mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
            <div className="rounded-full border border-zari-amber/55 bg-mango-mist/85 px-6 py-3 text-center shadow-sm">
              <p className="font-serif text-base font-semibold tracking-wide text-tangerine">
                {MARATHI_INVITE.brideFull}
              </p>
              <p className="text-xs sm:text-sm font-medium text-peacock-teal mt-0.5">
                {MARATHI_INVITE.brideParents}
              </p>
            </div>
            <div className="rounded-full border border-zari-amber/55 bg-mango-mist/85 px-6 py-3 text-center shadow-sm">
              <p className="font-serif text-base font-semibold tracking-wide text-tangerine">
                {MARATHI_INVITE.groomFull}
              </p>
              <p className="text-xs sm:text-sm font-medium text-peacock-teal mt-0.5">
                {MARATHI_INVITE.groomParents}
              </p>
            </div>
          </div>

          <p className="mt-6 mx-auto max-w-xl text-base leading-relaxed text-tamarind-muted">
            {MARATHI_INVITE.invitationNote}
          </p>

          {/* Overlapping Scalloped Wada Medallion & Circular Couple Portrait */}
          <div className="relative mx-auto mt-10 flex max-w-3xl flex-col sm:flex-row items-center justify-center">
            {/* Scalloped Flower-Cutout Architectural Wada Image */}
            <div className="relative h-72 w-72 sm:h-96 sm:w-96 shrink-0 drop-shadow-[0_22px_45px_rgba(152,29,77,0.18)]">
              <div className="scallop-medallion relative h-full w-full bg-zari-amber p-2.5">
                <div className="scallop-medallion relative h-full w-full overflow-hidden">
                  <Image
                    src="/to-saee-atharva-wedding/images/wada-hero.webp"
                    alt="Carved Maharashtrian heritage Wada decorated with mogra and marigolds"
                    fill
                    priority
                    sizes="(max-width: 640px) 288px, 384px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Overlapping Circular Couple Portrait Medallion */}
            <div className="-mt-10 sm:mt-14 sm:-ml-16 relative h-56 w-56 sm:h-72 sm:w-72 shrink-0 rounded-full border-4 border-honey-ivory bg-mango-mist p-2 shadow-[0_22px_50px_rgba(50,22,24,0.22)]">
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-zari-amber/80">
                <Image
                  src="/to-saee-atharva-wedding/images/marathi-couple.webp"
                  alt="Saee and Atharva in traditional Marathi wedding attire"
                  fill
                  sizes="288px"
                  className="object-cover"
                />
              </div>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-zari-amber bg-honey-ivory px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-rani-magenta shadow-sm">
                {MARATHI_INVITE.dates}
              </span>
            </div>
          </div>

          {/* Circular Brass Sundial Muhurat Countdown */}
          <div className="mt-12 inline-flex flex-col items-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-peacock-teal">
              {MARATHI_INVITE.muhurat}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3.5 sm:gap-5">
              {dials.map((d) => (
                <div
                  key={d.label}
                  className="flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border-2 border-zari-amber/70 bg-honey-ivory shadow-[0_10px_25px_rgba(199,139,30,0.14)]"
                >
                  <span className="font-serif text-2xl sm:text-3xl font-semibold text-rani-magenta tabular-nums leading-none">
                    {d.value}
                  </span>
                  <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-tamarind-muted">
                    {d.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Organic Wave Transition into Paithani Rani-Magenta Handloom Timeline */}
      <WavyBandEdge fillColor="#8B1744" />

      <section
        id="timeline"
        className="bg-paithani-rani px-4 sm:px-8 py-12 text-honey-ivory"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="font-marathi text-xl text-halad-gold">
              साखरपुडा ते सप्तपदी
            </p>
            <h2 className="mt-1 font-serif text-5xl sm:text-7xl font-semibold tracking-tight">
              The Wedding Loom
            </h2>
            <p className="mt-2 text-base text-mango-mist/85">
              Five sunlit &amp; starlit gatherings woven across{" "}
              {MARATHI_INVITE.venue}, {MARATHI_INVITE.city}
            </p>
          </div>

          {/* Alternating Zigzag Vertical Handloom Thread Timeline */}
          <div className="relative mt-14 space-y-12">
            {/* Central Zari Loom Thread on Desktop */}
            <div className="hidden md:block pointer-events-none absolute left-1/2 top-6 bottom-6 w-[2px] -translate-x-1/2 bg-gradient-to-b from-halad-gold/20 via-halad-gold to-halad-gold/20" />

            {MARATHI_RITUALS.map((ritual, i) => {
              const isEven = i % 2 === 0;
              return (
                <RevealBlock
                  key={ritual.code}
                  className="relative grid items-center gap-7 md:grid-cols-12"
                >
                  {/* Circular Medallion Photo */}
                  <div
                    className={`md:col-span-5 flex justify-center ${
                      isEven ? "md:order-1" : "md:order-3"
                    }`}
                  >
                    <div className="relative h-52 w-52 sm:h-60 sm:w-60 rounded-full border-2 border-halad-gold/80 bg-rani-deep p-2 shadow-[0_18px_45px_rgba(0,0,0,0.28)]">
                      <div className="relative h-full w-full overflow-hidden rounded-full">
                        <Image
                          src={ritual.image}
                          alt={ritual.title}
                          fill
                          sizes="240px"
                          className="object-cover"
                        />
                      </div>
                      <span
                        className="absolute -top-2 right-4 flex h-11 w-11 items-center justify-center rounded-full border-2 border-honey-ivory text-xs font-bold text-honey-ivory shadow"
                        style={{ backgroundColor: ritual.fabricTone }}
                      >
                        {ritual.code}
                      </span>
                    </div>
                  </div>

                  {/* Center Loom Knot Dot */}
                  <div className="hidden md:flex md:col-span-2 md:order-2 justify-center">
                    <div className="h-5 w-5 rounded-full border-4 border-rani-deep bg-halad-gold shadow-[0_0_0_4px_rgba(236,164,39,0.28)]" />
                  </div>

                  {/* Soft Rounded Ceremony Card */}
                  <div
                    className={`md:col-span-5 ${
                      isEven ? "md:order-3" : "md:order-1"
                    }`}
                  >
                    <div className="rounded-[32px] border border-halad-gold/40 bg-honey-ivory p-6 sm:p-7 text-espresso-ink shadow-lg">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-tangerine">
                          {ritual.day} · {ritual.time}
                        </span>
                        <span className="font-marathi text-xs font-medium text-peacock-teal">
                          {ritual.marathiTitle}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-rani-magenta">
                        {ritual.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-tamarind-muted">
                        {ritual.description}
                      </p>

                      <p className="mt-3 text-xs text-espresso-ink">
                        <span className="font-semibold text-peacock-teal">
                          Where:
                        </span>{" "}
                        {ritual.location}
                      </p>
                      <p className="mt-1 text-xs text-espresso-ink">
                        <span className="font-semibold text-peacock-teal">
                          Wardrobe:
                        </span>{" "}
                        {ritual.wardrobe}
                      </p>

                      <button
                        type="button"
                        onClick={() => downloadRitualIcs(ritual)}
                        className="mt-4 inline-flex items-center gap-2 rounded-full border border-rani-magenta/35 bg-mango-mist/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-rani-magenta transition hover:bg-rani-magenta hover:text-honey-ivory"
                      >
                        <CalendarPlus className="h-3.5 w-3.5" />
                        Add Reminder
                      </button>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      <WavyBandEdge fillColor="#8B1744" flip />

      {/* Section 3: Interactive Marathi Traditions (Ukhane Deck + Banana-Leaf Pangat Platter) */}
      <section id="traditions" className="px-4 sm:px-8 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-3xl mx-auto">
            <p className="font-marathi text-lg text-tangerine">
              मराठी संस्कृती व मेजवानी
            </p>
            <h2 className="mt-1 font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-rani-magenta">
              Verses &amp; Feast on a Banana Leaf
            </h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <UkhaneDeck />
            <BananaLeafPangat />
          </div>
        </div>
      </section>

      {/* Section 4: Paithani Silk Wardrobe Ribbons & Sahyadri Wada Hospitality */}
      <section id="wardrobe" className="px-4 sm:px-8 pb-14">
        <div className="mx-auto max-w-6xl space-y-10">
          {/* Woven Silk Swatch Ribbons */}
          <RevealBlock className="rounded-[40px] border border-zari-amber/50 bg-mango-mist/60 bg-zari-weave p-7 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-peacock-teal">
                  Wedding Palette Guide
                </p>
            <h2 className="mt-1 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-espresso-ink">
              Silk &amp; Zari Wardrobe
            </h2>
              </div>
              <p className="font-marathi text-sm text-rani-magenta">
                पैठणी, नऊवारी, हिरवा चुडा व पुणेरी फेटा
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WARDROBE_PALETTE.map((item) => (
                <div
                  key={item.title}
                  className="bg-zari-weave rounded-[28px] p-6 shadow-sm border border-zari-amber/35 transition hover:-translate-y-1"
                  style={{ backgroundColor: item.bg, color: item.fg }}
                >
                  <p className="font-marathi text-xs opacity-90">
                    {item.marathi}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed opacity-90">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </RevealBlock>

          {/* Compact Rounded Hospitality Pill Strip */}
          <RevealBlock className="rounded-[40px] border border-zari-amber/55 bg-honey-ivory p-7 sm:p-10 shadow-[0_18px_48px_rgba(92,11,43,0.06)]">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-tangerine">
                  The Estate
                </p>
                <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-rani-magenta">
                  {MARATHI_INVITE.venue}
                </h3>
                <p className="mt-2 text-sm text-tamarind-muted">
                  {MARATHI_INVITE.address}
                </p>
                <a
                  href={MARATHI_INVITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-peacock-teal px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-honey-ivory transition hover:opacity-90"
                >
                  <MapPin className="h-3.5 w-3.5 text-halad-gold" />
                  Directions to Mulshi
                </a>
              </div>

              <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-mango-mist/75 p-5 border border-zari-amber/35">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-peacock-teal">
                    Residence Window
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-espresso-ink">
                    {MARATHI_INVITE.stayWindow}
                  </p>
                </div>
                <div className="rounded-3xl bg-mango-mist/75 p-5 border border-zari-amber/35">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-peacock-teal">
                    Pune Arrivals &amp; Shuttles
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-espresso-ink">
                    {MARATHI_INVITE.shuttles}
                  </p>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Section 5: Split RSVP Studio & Family Blessings */}
      <section id="rsvp" className="px-4 sm:px-8 pb-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <RevealBlock className="overflow-hidden rounded-[44px] border border-zari-amber/60 bg-honey-ivory shadow-[0_24px_65px_rgba(92,11,43,0.12)]">
            <div className="grid lg:grid-cols-12">
              {/* Left Accent Column */}
              <div className="lg:col-span-5 bg-paithani-rani p-8 sm:p-11 text-honey-ivory flex flex-col justify-between">
                <div>
                  <p className="font-marathi text-base text-halad-gold">
                    आपल्या उपस्थितीची विनंती
                  </p>
                  <h2 className="mt-2 font-serif text-5xl sm:text-6xl font-semibold tracking-tight">
                    RSVP &amp; Ashirwad
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-mango-mist/85">
                    Kindly let the Deshpande &amp; Kulkarni families know your
                    plans by 15 November 2027 so we can welcome you to the
                    Mulshi Wada in comfort.
                  </p>
                </div>

                <div className="mt-8 rounded-3xl border border-halad-gold/35 bg-rani-deep/50 p-5 text-xs space-y-1.5">
                  <p className="uppercase tracking-[0.2em] text-halad-gold font-semibold">
                    Quick Details
                  </p>
                  <p className="text-mango-mist">
                    {MARATHI_INVITE.dates} · {MARATHI_INVITE.city}
                  </p>
                  <p className="text-mango-mist/80">{MARATHI_INVITE.muhurat}</p>
                </div>
              </div>

              {/* Right Form / Generated Pass */}
              <div className="lg:col-span-7 p-7 sm:p-11">
                {saved ? (
                  <div className="text-center py-4">
                    <p className="font-serif text-3xl font-semibold text-rani-magenta">
                      Dhanyavaad, {name}
                    </p>
                    <p className="mt-1 text-sm text-tamarind-muted">
                      Your response is confirmed. Save your personalized Patrika
                      Pass below.
                    </p>

                    <AkshataPassCard
                      guestName={name.trim() || guestName}
                      guests={guests}
                      attending={attending}
                      dietary={attending === "yes" ? dietary : undefined}
                    />

                    <button
                      type="button"
                      onClick={() => setSaved(false)}
                      className="mt-6 rounded-full border border-rani-magenta/35 px-6 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-rani-magenta hover:bg-mango-mist"
                    >
                      Edit Response
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRsvp} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-tamarind-muted">
                          Full Name / Family
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Rohan & Pallavi Kulkarni"
                          className="mt-1.5 w-full rounded-2xl border border-zari-amber/50 bg-mango-mist/40 px-4 py-2.5 text-sm outline-none focus:border-rani-magenta"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-tamarind-muted">
                          Party Size
                        </label>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="mt-1.5 w-full rounded-2xl border border-zari-amber/50 bg-mango-mist/40 px-4 py-2.5 text-sm outline-none focus:border-rani-magenta"
                        >
                          <option value={1}>1 Guest</option>
                          <option value={2}>2 Guests</option>
                          <option value={3}>3 Guests</option>
                          <option value={4}>4 Guests</option>
                          <option value={5}>5+ Family</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-tamarind-muted">
                          Dining Preference
                        </label>
                        <select
                          value={dietary}
                          onChange={(e) => setDietary(e.target.value)}
                          className="mt-1.5 w-full rounded-2xl border border-zari-amber/50 bg-mango-mist/40 px-4 py-2.5 text-sm outline-none focus:border-rani-magenta"
                        >
                          <option>Traditional Pure Veg</option>
                          <option>Jain Meal</option>
                          <option>Sattvik (No Onion/Garlic)</option>
                          <option>Vegan / Gluten-Free</option>
                        </select>
                      </div>

                      <div className="flex items-end gap-2">
                        <button
                          type="button"
                          onClick={() => setAttending("yes")}
                          className={`flex-1 rounded-2xl border py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                            attending === "yes"
                              ? "border-rani-magenta bg-rani-magenta text-honey-ivory"
                              : "border-zari-amber/50 text-rani-magenta hover:bg-mango-mist"
                          }`}
                        >
                          Attending
                        </button>
                        <button
                          type="button"
                          onClick={() => setAttending("no")}
                          className={`flex-1 rounded-2xl border py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                            attending === "no"
                              ? "border-peacock-teal bg-peacock-teal text-honey-ivory"
                              : "border-zari-amber/50 text-espresso-ink hover:bg-mango-mist"
                          }`}
                        >
                          With Wishes
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-tamarind-muted">
                        Arrival Note or Ukhana Blessing
                      </label>
                      <input
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Optional train/flight timing or warm blessing for Saee & Atharva"
                        className="mt-1.5 w-full rounded-2xl border border-zari-amber/50 bg-mango-mist/40 px-4 py-2.5 text-sm outline-none focus:border-rani-magenta"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={saving}
                      className="w-full rounded-full bg-tangerine py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-honey-ivory shadow-md transition hover:bg-rani-magenta disabled:opacity-60"
                    >
                      {saving ? "Saving..." : "Confirm & Download Patrika Pass"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </RevealBlock>

          {/* Guest Blessings Cards */}
          <div className="grid gap-5 md:grid-cols-2">
            {entries.slice(0, 4).map((entry) => (
              <div
                key={entry.id}
                className="rounded-3xl border border-zari-amber/45 bg-mango-mist/60 p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-xl font-semibold text-rani-magenta">
                    {entry.name}
                  </span>
                  <span className="rounded-full bg-honey-ivory px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-peacock-teal">
                    {entry.attending === "yes"
                      ? `${entry.guests} Attending`
                      : "Blessings Sent"}
                  </span>
                </div>
                <p className="mt-2.5 text-sm italic leading-relaxed text-tamarind-muted">
                  &ldquo;{entry.note}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Tapered Footer */}
      <footer className="bg-paithani-rani py-12 px-4 text-center text-honey-ivory">
        <p className="font-marathi text-2xl text-halad-gold">सस्नेह निमंत्रण</p>
        <p className="mt-1 font-serif text-3xl font-semibold">
          The Deshpande &amp; Kulkarni Families
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-2 rounded-full border border-halad-gold/75 bg-honey-ivory/10 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-honey-ivory transition hover:bg-honey-ivory/20"
          >
            {copiedShare ? (
              <Check className="h-3.5 w-3.5 text-halad-gold" />
            ) : (
              <Share2 className="h-3.5 w-3.5 text-halad-gold" />
            )}
            {copiedShare ? "Invitation Link Copied" : "Share Patrika"}
          </button>
        </div>

        <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-mango-mist/75">
          {MARATHI_INVITE.brideFirst} &amp; {MARATHI_INVITE.groomFirst} ·{" "}
          {MARATHI_INVITE.dates} · {MARATHI_INVITE.city}
        </p>
        <p className="relative z-10 mt-8 px-4 pb-6 text-center text-[11px] uppercase tracking-[0.2em] text-mango-mist/75">
          Designed with <span aria-label="love">♥</span> by{" "}
          <a href="https://aaiyeji.in" target="_blank" rel="noopener" className="underline underline-offset-4 hover:opacity-80">
            aaiyeji.in
          </a>
        </p>
      </footer>
    </div>
  );
}
