"use client";

import React, { useEffect, useState } from "react";
import { Check, Heart, Music, Send, Sparkles } from "lucide-react";
import {
  CELEBRATION_EVENTS,
  INITIAL_BLESSINGS,
  RsvpBlessing,
} from "@/data/weddingData";
import { LaceDivider, RoyalCameoCrest } from "./RoyalOrnament";

const SIDES: RsvpBlessing["side"][] = [
  "Bride · Kapoor",
  "Groom · Malhotra",
  "Cherished Friends",
];

export default function RsvpSection() {
  const [blessings, setBlessings] = useState<RsvpBlessing[]>(INITIAL_BLESSINGS);
  const [name, setName] = useState("");
  const [side, setSide] = useState<RsvpBlessing["side"]>("Cherished Friends");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [selectedCeremonies, setSelectedCeremonies] = useState<string[]>(
    CELEBRATION_EVENTS.map((c) => c.title)
  );
  const [songRequest, setSongRequest] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [errorNote, setErrorNote] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/rsvp")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.entries) && data.entries.length > 0) {
          setBlessings(data.entries);
        }
      })
      .catch(() => {});
  }, []);

  const toggleCeremony = (title: string) => {
    setSelectedCeremonies((prev) =>
      prev.includes(title) ? prev.filter((c) => c !== title) : [...prev, title]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorNote(null);
    setStatusNote(null);

    if (!name.trim()) {
      setErrorNote("Kindly share your name or family name before sending.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          side,
          attending,
          guests: attending === "yes" ? guests : 0,
          ceremonies: attending === "yes" ? selectedCeremonies : [],
          songRequest: songRequest.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorNote(data?.error || "Unable to save your response.");
      } else {
        if (Array.isArray(data?.entries)) {
          setBlessings(data.entries);
        }
        setStatusNote(
          attending === "yes"
            ? "With gratitude—your royal postcard & seat at Taj Falaknuma Palace are confirmed!"
            : "Your loving wishes have been pinned to our keepsake wall."
        );
        setName("");
        setSongRequest("");
        setMessage("");
      }
    } catch {
      setErrorNote("Could not connect right now. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-porcelain-lattice py-22 sm:py-28 text-ink"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-mauve">
            Kindly Reply Before 10 January 2027
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-amethyst">
            Send Your Love Postcard &amp; RSVP
          </h2>
          <LaceDivider className="mt-4 w-52 h-6" tone="amethyst" />
        </div>

        {/* Stamped Royal Postcard Form */}
        <div className="relative rounded-[2rem] border-2 border-champagne/45 bg-white p-7 sm:p-10 shadow-[0_28px_85px_rgba(75,35,64,0.12)]">
          {/* Decorative Corner Postage Stamp */}
          <div className="hidden sm:flex absolute top-7 right-7 flex-col items-center justify-center rounded-xl border border-dashed border-petal/60 bg-rosewater px-3.5 py-2.5 text-amethyst">
            <RoyalCameoCrest className="h-9 w-9" />
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em]">
              14–16 Feb · HYD
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="sm:pr-28">
              <p className="font-script text-3xl text-petal">Dear Ira &amp; Kabir,</p>
              <p className="mt-1 text-sm text-ink/70">
                Let us know which gatherings you&apos;ll celebrate with us and leave a
                heartfelt blessing below.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-xs font-semibold uppercase tracking-[0.2em] text-mauve"
                >
                  Your Name / Family Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Meera & Aditya Sharma"
                  className="mt-2 w-full rounded-xl border border-champagne/45 bg-porcelain px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-amethyst focus:outline-none focus:ring-2 focus:ring-amethyst/15"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-mauve">
                  With Love From
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SIDES.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSide(option)}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                        side === option
                          ? "border-amethyst bg-amethyst text-porcelain shadow-sm"
                          : "border-champagne/45 bg-porcelain text-ink/80 hover:border-petal"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-mauve">
                  Attendance
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                      attending === "yes"
                        ? "border-amethyst bg-amethyst text-porcelain"
                        : "border-champagne/45 bg-porcelain text-ink/75"
                    }`}
                  >
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                      attending === "no"
                        ? "border-amethyst bg-amethyst text-porcelain"
                        : "border-champagne/45 bg-porcelain text-ink/75"
                    }`}
                  >
                    Sends Love
                  </button>
                </div>
              </div>

              {attending === "yes" && (
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-xs font-semibold uppercase tracking-[0.2em] text-mauve"
                  >
                    Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-2 w-full rounded-xl border border-champagne/45 bg-porcelain px-4 py-2.5 text-sm text-ink focus:border-amethyst focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {attending === "yes" && (
                <div>
                  <label
                    htmlFor="rsvp-song"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-mauve"
                  >
                    <Music className="h-3.5 w-3.5 text-petal" />
                    Song Request (Optional)
                  </label>
                  <input
                    id="rsvp-song"
                    type="text"
                    value={songRequest}
                    onChange={(e) => setSongRequest(e.target.value)}
                    placeholder="e.g., Kesariya"
                    className="mt-2 w-full rounded-xl border border-champagne/45 bg-porcelain px-4 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-amethyst focus:outline-none"
                  />
                </div>
              )}
            </div>

            {attending === "yes" && (
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-mauve">
                  Celebrations Attending
                </span>
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {CELEBRATION_EVENTS.map((c) => {
                    const checked = selectedCeremonies.includes(c.title);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => toggleCeremony(c.title)}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-all cursor-pointer ${
                          checked
                            ? "border-amethyst/45 bg-petal-soft/45 text-amethyst font-semibold"
                            : "border-champagne/35 bg-porcelain text-ink/70"
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? "border-amethyst bg-amethyst text-porcelain"
                              : "border-ink/30"
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <span className="truncate">{c.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="rsvp-message"
                className="block text-xs font-semibold uppercase tracking-[0.2em] text-mauve"
              >
                Your Blessing or Love Note
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a warm blessing, memory, or marriage advice for Ira & Kabir..."
                className="mt-2 w-full rounded-xl border border-champagne/45 bg-porcelain px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-amethyst focus:outline-none focus:ring-2 focus:ring-amethyst/15"
              />
            </div>

            {errorNote && (
              <p className="rounded-xl bg-petal-soft px-4 py-2.5 text-xs font-medium text-amethyst">
                {errorNote}
              </p>
            )}

            {statusNote && (
              <div className="rounded-xl border border-champagne/50 bg-champagne-mist px-4 py-3 text-xs sm:text-sm font-medium text-amethyst flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-petal" />
                <span>{statusNote}</span>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-amethyst px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-porcelain shadow-[0_12px_30px_rgba(75,35,64,0.28)] hover:bg-amethyst-deep disabled:opacity-60 transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Sending Postcard..." : "Send Love Postcard"}
              </button>
            </div>
          </form>
        </div>

        {/* Guest Love Postcards Grid */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mauve">
                Keepsake Guestbook
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-amethyst">
                Postcards of Love ({blessings.length})
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {blessings.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl border border-champagne/40 bg-white/90 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-amethyst">
                        {entry.name}
                      </h4>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-mauve">
                        {entry.side}
                        {entry.attending === "yes" && entry.guests > 0
                          ? ` · ${entry.guests} ${entry.guests === 1 ? "Guest" : "Guests"}`
                          : " · Sending Love"}
                      </p>
                    </div>
                    <Heart className="h-4 w-4 shrink-0 fill-petal text-petal" />
                  </div>

                  {entry.message && (
                    <p className="mt-3 font-editorial italic text-base text-ink/85 leading-relaxed">
                      “{entry.message}”
                    </p>
                  )}
                </div>

                {entry.songRequest && (
                  <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-rosewater px-3 py-1 text-[11px] text-amethyst">
                    <Music className="h-3 w-3 text-petal" />
                    {entry.songRequest}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
