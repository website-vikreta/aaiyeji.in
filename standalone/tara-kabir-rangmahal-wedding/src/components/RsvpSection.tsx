"use client";

import React, { useEffect, useState } from "react";
import { Check, Heart, Send } from "lucide-react";
import { RsvpWish, UTSAV_DATA } from "@/data/utsavData";

const CEREMONY_NAMES = UTSAV_DATA.events.map((e) => e.name);

export function RsvpSection() {
  const [entries, setEntries] = useState<RsvpWish[]>([]);
  const [name, setName] = useState("");
  const [side, setSide] = useState<RsvpWish["side"]>("Friends & Guests");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [ceremonies, setCeremonies] = useState<string[]>([...CEREMONY_NAMES]);
  const [blessing, setBlessing] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/rsvp")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.entries)) setEntries(data.entries);
      })
      .catch(() => {});
  }, []);

  const toggleCeremony = (c: string) => {
    setCeremonies((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Please share your name to send your RSVP.");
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
          ceremonies: attending === "yes" ? ceremonies : [],
          blessing: blessing.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to submit right now.");
      } else {
        if (Array.isArray(data.entries)) setEntries(data.entries);
        setSubmitted(true);
        setName("");
        setBlessing("");
      }
    } catch {
      setError("Network error while sending RSVP. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="sandstone-surface relative overflow-hidden py-20 md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <img
            src="/images/motif-toast.webp"
            alt="Celebration toast illustration"
            className="mx-auto mb-3 h-20 w-auto object-contain mix-blend-multiply"
          />
          <p className="font-sans-body text-xs font-bold uppercase tracking-[0.28em] text-[#C2185B]">
            Chapter V · Kindly Respond
          </p>
          <h2
            className="font-display mt-2 font-bold text-[#064245]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            Save Your Seat &amp; Send Wishes
          </h2>
          <p className="font-sans-body mx-auto mt-3 max-w-lg text-sm text-[#1B2347]/80 sm:text-base">
            Let us know which Udaipur festivities you&apos;ll join by 1 February
            2027.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border-2 border-[#EE9B00]/45 bg-white/90 p-6 shadow-2xl sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="font-sans-body block text-xs font-bold uppercase tracking-[0.18em] text-[#064245]">
                  Guest / Family Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Riya & Kabir Malhotra"
                  className="font-sans-body mt-2 w-full rounded-xl border border-[#EE9B00]/45 bg-[#FFFDF8] px-4 py-3 text-sm text-[#1B2347] outline-none focus:border-[#E04826]"
                />
              </div>

              <div>
                <label className="font-sans-body block text-xs font-bold uppercase tracking-[0.18em] text-[#064245]">
                  Celebrating With
                </label>
                <select
                  value={side}
                  onChange={(e) => setSide(e.target.value as RsvpWish["side"])}
                  className="font-sans-body mt-2 w-full rounded-xl border border-[#EE9B00]/45 bg-[#FFFDF8] px-4 py-3 text-sm text-[#1B2347] outline-none focus:border-[#E04826]"
                >
                  <option value="Bride · Suryavanshi">Bride · Suryavanshi</option>
                  <option value="Groom · Rathore">Groom · Rathore</option>
                  <option value="Friends & Guests">Friends &amp; Guests</option>
                </select>
              </div>

              <div>
                <label className="font-sans-body block text-xs font-bold uppercase tracking-[0.18em] text-[#064245]">
                  Attendance
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`font-sans-body rounded-xl border px-3 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                      attending === "yes"
                        ? "border-[#0B6E6E] bg-[#0B6E6E] text-[#FFF7EC]"
                        : "border-[#EE9B00]/45 bg-[#FFFDF8] text-[#1B2347]"
                    }`}
                  >
                    Count Us In!
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`font-sans-body rounded-xl border px-3 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                      attending === "no"
                        ? "border-[#C2185B] bg-[#C2185B] text-[#FFF7EC]"
                        : "border-[#EE9B00]/45 bg-[#FFFDF8] text-[#1B2347]"
                    }`}
                  >
                    Sending Love
                  </button>
                </div>
              </div>

              {attending === "yes" && (
                <>
                  <div>
                    <label className="font-sans-body block text-xs font-bold uppercase tracking-[0.18em] text-[#064245]">
                      Party Size
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="font-sans-body mt-2 w-full rounded-xl border border-[#EE9B00]/45 bg-[#FFFDF8] px-4 py-3 text-sm text-[#1B2347] outline-none focus:border-[#E04826]"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-sans-body block text-xs font-bold uppercase tracking-[0.18em] text-[#064245]">
                      Events Joining
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {CEREMONY_NAMES.map((c) => {
                        const active = ceremonies.includes(c);
                        return (
                          <button
                            key={c}
                            type="button"
                            onClick={() => toggleCeremony(c)}
                            className={`font-sans-body inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? "border-[#E04826] bg-[#E04826] text-[#FFF7EC]"
                                : "border-[#EE9B00]/50 bg-[#FFFDF8] text-[#1B2347]"
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" />}
                            <span>{c}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              <div className="sm:col-span-2">
                <label className="font-sans-body block text-xs font-bold uppercase tracking-[0.18em] text-[#064245]">
                  Warm Note or Sangeet Song Request
                </label>
                <textarea
                  rows={3}
                  value={blessing}
                  onChange={(e) => setBlessing(e.target.value)}
                  placeholder="Share your blessings or a dance-floor request..."
                  className="font-sans-body mt-2 w-full rounded-xl border border-[#EE9B00]/45 bg-[#FFFDF8] px-4 py-3 text-sm text-[#1B2347] outline-none focus:border-[#E04826]"
                />
              </div>
            </div>

            {error && (
              <p className="font-sans-body mt-4 text-xs font-semibold text-[#C2185B]">
                {error}
              </p>
            )}

            {submitted && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#0B6E6E]/35 bg-[#0B6E6E]/10 px-4 py-3 text-sm font-medium text-[#064245]">
                <Heart className="h-4 w-4 shrink-0 text-[#C2185B]" />
                <span>
                  RSVP received! Your joyful note is now on our Udaipur wall of
                  wishes.
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="font-sans-body mt-6 inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E04826] via-[#C2185B] to-[#0B6E6E] px-8 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FFF7EC] shadow-lg transition-transform hover:scale-[1.02] disabled:opacity-60"
            >
              <Send className="h-4 w-4 text-[#EE9B00]" />
              <span>{submitting ? "Sending..." : "Confirm RSVP & Wishes"}</span>
            </button>
          </form>

          {/* Keepsake Wishes */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-baseline justify-between border-b-2 border-[#EE9B00]/45 pb-3">
              <h3 className="font-display text-2xl font-bold text-[#064245]">
                Wall of Joy
              </h3>
              <span className="font-sans-body text-xs font-bold uppercase tracking-[0.18em] text-[#E04826]">
                {entries.length} Notes
              </span>
            </div>

            <div className="max-h-[460px] space-y-4 overflow-y-auto pr-1">
              {entries.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-2xl border border-[#EE9B00]/40 bg-white/85 p-5 shadow-md"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[#064245]">
                      {entry.name}
                    </h4>
                    <span className="font-sans-body text-[11px] font-semibold uppercase tracking-wider text-[#C2185B]">
                      {entry.side}
                    </span>
                  </div>
                  {entry.blessing && (
                    <p className="font-sans-body mt-2 text-sm italic leading-relaxed text-[#1B2347]/85">
                      &ldquo;{entry.blessing}&rdquo;
                    </p>
                  )}
                  <p className="font-sans-body mt-2.5 text-[11px] font-semibold text-[#0B6E6E]">
                    {entry.attending === "yes"
                      ? `Celebrating in Udaipur · ${entry.guests} ${
                          entry.guests === 1 ? "Guest" : "Guests"
                        }`
                      : "Sending blessings from afar"}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
