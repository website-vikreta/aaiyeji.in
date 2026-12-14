"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Heart, MapPin, Share2 } from "lucide-react";
import TrainRouteTimeline from "./TrainRouteTimeline";
import VinylJukebox from "./VinylJukebox";
import CinemaTicketPass from "./CinemaTicketPass";
import {
  EXPRESS_INFO,
  FILM_CREDITS,
  INITIAL_RSVPS,
  RsvpEntry,
} from "@/data/filmyWeddingData";

function computeCountdown(iso: string) {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export default function ExpressInviteView({
  guestName,
}: {
  guestName: string;
}) {
  const [countdown, setCountdown] = useState({
    days: 382,
    hours: 6,
    mins: 18,
    secs: 0,
  });
  const [copiedShare, setCopiedShare] = useState(false);

  const [entries, setEntries] = useState<RsvpEntry[]>(INITIAL_RSVPS);
  const [name, setName] = useState(
    guestName === "Honored Guest" ? "" : guestName
  );
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [dietary, setDietary] = useState("Pure Veg Feast");
  const [dialogue, setDialogue] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const t0 = window.setTimeout(
      () => setCountdown(computeCountdown(EXPRESS_INFO.departureISO)),
      0
    );
    const interval = window.setInterval(
      () => setCountdown(computeCountdown(EXPRESS_INFO.departureISO)),
      1000
    );
    return () => {
      window.clearTimeout(t0);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    fetch("/api/rsvp?site=naina-aditya-wedding")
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
      const res = await fetch("/api/rsvp?site=naina-aditya-wedding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attending,
          guests,
          dietary,
          dialogue: dialogue.trim(),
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

  const flaps = [
    { label: "Days", value: String(countdown.days) },
    { label: "Hrs", value: String(countdown.hours).padStart(2, "0") },
    { label: "Min", value: String(countdown.mins).padStart(2, "0") },
    { label: "Sec", value: String(countdown.secs).padStart(2, "0") },
  ];

  return (
    <div className="min-h-screen w-full continuous-express-backdrop text-reel-ink">
      {/* Minimal Open Top Navigation Directly Over Continuous Surface */}
      <header className="sticky top-0 z-30 border-b border-marquee-gold/30 bg-cinema-cream/85 px-4 sm:px-8 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-poster-red fill-poster-red/20" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-midnight-reel">
              {EXPRESS_INFO.routeHeader}
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-5 text-[11px] font-semibold uppercase tracking-wider text-reel-muted">
            <a href="#route" className="hover:text-poster-red transition">
              Celebrations
            </a>
            <a href="#soundtrack" className="hover:text-poster-red transition">
              Soundtrack
            </a>
            <a href="#terminus" className="hover:text-poster-red transition">
              Venue
            </a>
            <a
              href="#ticket-booth"
              className="rounded-full bg-poster-red px-4 py-1.5 text-cinema-cream hover:bg-midnight-reel transition"
            >
              RSVP
            </a>
          </nav>
        </div>
      </header>

      {/* Section 1: Open Asymmetric Hero Spread (One Continuous Surface, Zero Boxes) */}
      <section className="px-4 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-6xl grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Seamless Borderless Floating Artwork */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md pb-10 sm:pr-6">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[28px] shadow-[0_28px_65px_rgba(66,18,35,0.22)]">
                <Image
                  src="/to-naina-aditya-wedding/images/hero-train-poster.webp"
                  alt="Storybook illustration of Naina and Aditya on the Mohabbat Express train at sunset"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 448px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-reel/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 text-cinema-cream">
                  <p className="font-script text-3xl text-marquee-gold">
                    Mohabbat Express
                  </p>
                  <p className="font-ticket text-[10px] uppercase tracking-[0.2em]">
                    18–19 Dec 2027
                  </p>
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-2 right-0 w-44 rotate-3 rounded-2xl bg-cinema-cream p-1.5 shadow-[0_18px_40px_rgba(43,21,24,0.25)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/to-naina-aditya-wedding/images/couple-portrait.webp"
                    alt="Portrait of Naina and Aditya under marigold garlands"
                    fill
                    sizes="176px"
                    className="object-cover"
                  />
                </div>
                <p className="py-1 text-center font-script text-xl text-poster-red">
                  Naina &amp; Aditya
                </p>
              </div>
            </div>
          </div>

          {/* Right: Open Editorial Wedding Billing */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-poster-red">
                {EXPRESS_INFO.dates}
              </span>
              <span className="text-marquee-gold">·</span>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-rail-mint">
                {EXPRESS_INFO.invocation}
              </span>
            </div>

            <p className="font-script text-4xl text-poster-red">
              With warm regards to {guestName},
            </p>

            <div className="space-y-4">
              <div>
                <h1 className="font-poster text-6xl sm:text-7xl leading-none text-midnight-reel">
                  {EXPRESS_INFO.brideFirst}{" "}
                  <span className="text-poster-red">Kapoor</span>
                </h1>
                <p className="mt-1.5 text-sm sm:text-base text-rail-mint font-medium">
                  {EXPRESS_INFO.brideRelation} ·{" "}
                  <span className="italic text-reel-muted">
                    {EXPRESS_INFO.brideCity}
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4">
                <span className="font-script text-4xl sm:text-5xl text-poster-red">
                  ties the knot with
                </span>
                <span className="hidden sm:block h-[1px] w-28 bg-marquee-gold/75" />
              </div>

              <div>
                <p className="font-poster text-6xl sm:text-7xl leading-none text-midnight-reel">
                  {EXPRESS_INFO.groomFirst}{" "}
                  <span className="text-rail-mint">Khurana</span>
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-rail-mint font-medium">
                  {EXPRESS_INFO.groomRelation} ·{" "}
                  <span className="italic text-reel-muted">
                    {EXPRESS_INFO.groomCity}
                  </span>
                </p>
              </div>
            </div>

            <p className="text-base leading-relaxed text-reel-muted max-w-xl mx-auto lg:mx-0">
              {EXPRESS_INFO.logline}
            </p>

            {/* Open Countdown Numerals */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-8">
              <div className="flex items-baseline gap-6 border-y border-marquee-gold/35 py-2.5">
                {flaps.map((f) => (
                  <div key={f.label} className="text-center">
                    <span className="block font-poster text-3xl text-midnight-reel tabular-nums leading-none">
                      {f.value}
                    </span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-poster-red font-semibold">
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#route"
                  className="rounded-full bg-poster-red px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cinema-cream shadow-sm transition hover:bg-poster-red-deep"
                >
                  Celebrations
                </a>
                <a
                  href="#ticket-booth"
                  className="rounded-full border border-midnight-reel/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-midnight-reel transition hover:bg-midnight-reel hover:text-cinema-cream"
                >
                  RSVP
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-marquee-gold/45 to-transparent" />
      </div>

      {/* Section 2: Continuous Flow Celebrations */}
      <section id="route" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-script text-4xl text-poster-red">
              Two Days of Love &amp; Festivities
            </p>
            <h2 className="mt-1 font-poster text-4xl sm:text-6xl text-midnight-reel">
              The Wedding Celebrations
            </h2>
          </div>

          <TrainRouteTimeline />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-marquee-gold/45 to-transparent" />
      </div>

      {/* Section 3: Open Vinyl Soundtrack */}
      <section id="soundtrack" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-6xl">
          <VinylJukebox />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-marquee-gold/45 to-transparent" />
      </div>

      {/* Section 4: Open Couple Portrait, Destination & Family Hosts */}
      <section id="terminus" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_22px_55px_rgba(66,18,35,0.16)]">
              <Image
                src="/to-naina-aditya-wedding/images/couple-portrait.webp"
                alt="Naina and Aditya smiling together in traditional bridal attire under marigold garlands"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-center font-script text-3xl text-poster-red">
              Together Forever · Naina &amp; Aditya
            </p>
          </div>

          <div className="lg:col-span-7 grid gap-8 sm:grid-cols-2">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-rail-mint">
                The Wedding Palace
              </p>
              <h2 className="font-poster text-3xl text-midnight-reel">
                {EXPRESS_INFO.venue}
              </h2>
              <p className="text-sm text-reel-muted leading-relaxed">
                {EXPRESS_INFO.address}
              </p>
              <div className="space-y-2 border-l-2 border-marquee-gold/65 pl-4 text-sm text-reel-ink">
                <p>{EXPRESS_INFO.stayWindow}</p>
                <p className="text-reel-muted">{EXPRESS_INFO.transferNote}</p>
              </div>
              <a
                href={EXPRESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-rail-mint px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-cinema-cream transition hover:bg-midnight-reel"
              >
                <MapPin className="h-4 w-4 text-marquee-gold" />
                View Palace Map
              </a>
            </div>

            <div className="space-y-4 sm:border-l sm:border-marquee-gold/30 sm:pl-8">
              <p className="font-script text-3xl text-poster-red">
                Our Families
              </p>
              <dl className="space-y-3.5">
                {FILM_CREDITS.map((credit) => (
                  <div key={credit.role}>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-rail-mint">
                      {credit.role}
                    </dt>
                    <dd className="text-sm text-midnight-reel mt-0.5 leading-snug">
                      {credit.names}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-marquee-gold/45 to-transparent" />
      </div>

      {/* Section 5: Borderless Flowing RSVP & Guestbook */}
      <section id="ticket-booth" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-4xl space-y-14">
          {saved ? (
            <div className="py-4 text-center">
              <p className="font-script text-5xl text-poster-red">
                With Gratitude, {name}
              </p>
              <p className="mt-1 text-base text-reel-muted">
                Your RSVP is saved. Download your personalized wedding pass
                below.
              </p>

              <CinemaTicketPass
                guestName={name.trim() || guestName}
                guests={guests}
                attending={attending}
                dietary={attending === "yes" ? dietary : undefined}
              />

              <button
                type="button"
                onClick={() => setSaved(false)}
                className="mt-6 rounded-full border border-midnight-reel/40 px-6 py-2 text-xs font-semibold uppercase tracking-wider text-midnight-reel hover:bg-ticket-buff"
              >
                Edit Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleRsvp} className="space-y-7">
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rail-mint">
                  Kindly reply by 15 November 2027
                </p>
                <h2 className="mt-1 font-poster text-4xl sm:text-5xl text-midnight-reel">
                  RSVP &amp; Warm Wishes
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-reel-muted">
                    Guest / Family Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan & Simran Verma"
                    className="mt-1.5 w-full border-b border-marquee-gold/70 bg-transparent py-2.5 text-sm outline-none focus:border-poster-red"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-reel-muted">
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-1.5 w-full border-b border-marquee-gold/70 bg-transparent py-2.5 text-sm outline-none focus:border-poster-red"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                    <option value={5}>5+ Family</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-reel-muted">
                    Feast Preference
                  </label>
                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="mt-1.5 w-full border-b border-marquee-gold/70 bg-transparent py-2.5 text-sm outline-none focus:border-poster-red"
                  >
                    <option>Pure Veg Feast</option>
                    <option>Jain / Sattvik</option>
                    <option>Standard Dining</option>
                    <option>Vegan / Gluten-Free</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setAttending("yes")}
                  className={`rounded-full border py-3 text-xs font-semibold uppercase tracking-wider transition ${
                    attending === "yes"
                      ? "border-poster-red bg-poster-red text-cinema-cream"
                      : "border-marquee-gold/60 text-midnight-reel hover:bg-ticket-buff/50"
                  }`}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttending("no")}
                  className={`rounded-full border py-3 text-xs font-semibold uppercase tracking-wider transition ${
                    attending === "no"
                      ? "border-rail-mint bg-rail-mint text-cinema-cream"
                      : "border-marquee-gold/60 text-midnight-reel hover:bg-ticket-buff/50"
                  }`}
                >
                  Sending Love From Afar
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-reel-muted">
                  Arrival Timing or Blessing for the Couple
                </label>
                <input
                  type="text"
                  value={dialogue}
                  onChange={(e) => setDialogue(e.target.value)}
                  placeholder="Share a favorite memory, song note, or arrival details"
                  className="mt-1.5 w-full border-b border-marquee-gold/70 bg-transparent py-2.5 text-sm outline-none focus:border-poster-red"
                />
              </div>

              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-poster-red px-10 py-3.5 text-xs font-semibold uppercase tracking-widest text-cinema-cream shadow-md transition hover:bg-midnight-reel hover:text-marquee-gold disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Confirm RSVP & Get Keepsake Pass"}
                </button>
              </div>
            </form>
          )}

          {/* Open Flowing Guest Notes (Bordered only by delicate bottom rule) */}
          <div className="grid gap-8 sm:grid-cols-2 border-t border-marquee-gold/35 pt-10">
            {entries.slice(0, 4).map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-poster text-xl text-midnight-reel">
                    {entry.name}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-rail-mint">
                    {entry.attending === "yes"
                      ? `${entry.guests} Attending`
                      : "Blessings Sent"}
                  </span>
                </div>
                <p className="text-sm italic text-reel-muted leading-relaxed">
                  {entry.dialogue}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Continuous Footer */}
      <footer className="border-t border-marquee-gold/40 py-14 px-4 text-center">
        <p className="font-script text-4xl text-poster-red">
          With Warmth &amp; Love
        </p>
        <p className="mt-1 font-poster text-3xl sm:text-4xl text-midnight-reel">
          The Kapoor &amp; Khurana Families
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-2 rounded-full border border-midnight-reel/35 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-midnight-reel transition hover:bg-poster-red hover:text-cinema-cream hover:border-poster-red"
          >
            {copiedShare ? (
              <Check className="h-4 w-4" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
            {copiedShare ? "Invitation Link Copied" : "Share Invitation"}
          </button>
        </div>

        <p className="mt-6 text-xs uppercase tracking-[0.22em] text-reel-muted">
          {EXPRESS_INFO.brideFirst} &amp; {EXPRESS_INFO.groomFirst} ·{" "}
          {EXPRESS_INFO.dates} · {EXPRESS_INFO.city}
        </p>
        <p className="relative z-10 mt-8 px-4 pb-6 text-center text-[11px] uppercase tracking-[0.2em] text-reel-muted">
          Designed with <span aria-label="love">♥</span> by{" "}
          <a href="https://aaiyeji.in" target="_blank" rel="noopener" className="underline underline-offset-4 hover:opacity-80">
            aaiyeji.in
          </a>
        </p>
      </footer>
    </div>
  );
}
