"use client";

import React, { useEffect, useState } from "react";
import { Check, Heart, Send } from "lucide-react";
import { RsvpBlessing, WEDDING_DATA } from "@/data/weddingData";
import { OrnamentalDivider } from "@/components/RomanticArtworks";

const CEREMONY_OPTIONS = WEDDING_DATA.events.map((e) => e.name);

export function RsvpSection() {
  const [entries, setEntries] = useState<RsvpBlessing[]>([]);
  const [name, setName] = useState("");
  const [side, setSide] =
    useState<RsvpBlessing["side"]>("Friends & Guests");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [ceremonies, setCeremonies] = useState<string[]>([
    "Haldi",
    "Sangeet",
    "Wedding Ceremony",
  ]);
  const [blessing, setBlessing] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/rsvp")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.entries)) {
          setEntries(data.entries);
        }
      })
      .catch(() => {});
  }, []);

  const toggleCeremony = (label: string) => {
    setCeremonies((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Please share your name so we can reserve your welcome.");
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
        setError(data?.error || "Could not record your RSVP right now.");
      } else {
        if (Array.isArray(data.entries)) setEntries(data.entries);
        setSubmitted(true);
        setName("");
        setBlessing("");
      }
    } catch {
      setError("Network issue while sending your wishes. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="parchment-surface relative overflow-hidden py-20 md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-sans-editorial text-xs font-semibold uppercase tracking-[0.28em] text-[#3C5147]">
            Chapter V · Kindly Reply
          </p>
          <h2
            className="font-serif-display mt-3 font-semibold text-[#102D25]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            Blessings &amp; RSVP
          </h2>
          <p className="font-sans-editorial mx-auto mt-3 max-w-lg text-sm text-[#102D25]/80 sm:text-base">
            Kindly confirm your presence by 15 January 2027, and leave a warm
            note for our keepsake patrika.
          </p>
          <OrnamentalDivider />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#C5A36A]/45 bg-[#FAF3E8]/85 p-6 shadow-xl sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="font-sans-editorial block text-xs font-semibold uppercase tracking-[0.18em] text-[#3C5147]">
                  Guest / Family Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Anjali & Sameer Gokhale"
                  className="font-sans-editorial mt-2 w-full rounded-xl border border-[#C5A36A]/45 bg-[#FFFDF8] px-4 py-3 text-sm text-[#102D25] outline-none transition-colors focus:border-[#102D25]"
                />
              </div>

              <div>
                <label className="font-sans-editorial block text-xs font-semibold uppercase tracking-[0.18em] text-[#3C5147]">
                  Celebrating With
                </label>
                <select
                  value={side}
                  onChange={(e) =>
                    setSide(e.target.value as RsvpBlessing["side"])
                  }
                  className="font-sans-editorial mt-2 w-full rounded-xl border border-[#C5A36A]/45 bg-[#FFFDF8] px-4 py-3 text-sm text-[#102D25] outline-none focus:border-[#102D25]"
                >
                  <option value="Bride · Deshmukh">Bride · Deshmukh</option>
                  <option value="Groom · Joshi">Groom · Joshi</option>
                  <option value="Friends & Guests">Friends &amp; Guests</option>
                </select>
              </div>

              <div>
                <label className="font-sans-editorial block text-xs font-semibold uppercase tracking-[0.18em] text-[#3C5147]">
                  Will You Join Us?
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`font-sans-editorial rounded-xl border px-3 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      attending === "yes"
                        ? "border-[#102D25] bg-[#102D25] text-[#F1E8D9]"
                        : "border-[#C5A36A]/45 bg-[#FFFDF8] text-[#102D25]"
                    }`}
                  >
                    Joyfully Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`font-sans-editorial rounded-xl border px-3 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      attending === "no"
                        ? "border-[#24162D] bg-[#24162D] text-[#F1E8D9]"
                        : "border-[#C5A36A]/45 bg-[#FFFDF8] text-[#102D25]"
                    }`}
                  >
                    With Warm Wishes
                  </button>
                </div>
              </div>

              {attending === "yes" && (
                <>
                  <div>
                    <label className="font-sans-editorial block text-xs font-semibold uppercase tracking-[0.18em] text-[#3C5147]">
                      Number of Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="font-sans-editorial mt-2 w-full rounded-xl border border-[#C5A36A]/45 bg-[#FFFDF8] px-4 py-3 text-sm text-[#102D25] outline-none focus:border-[#102D25]"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-sans-editorial block text-xs font-semibold uppercase tracking-[0.18em] text-[#3C5147]">
                      Events Attending
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {CEREMONY_OPTIONS.map((c) => {
                        const active = ceremonies.includes(c);
                        return (
                          <button
                            key={c}
                            type="button"
                            onClick={() => toggleCeremony(c)}
                            className={`font-sans-editorial inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#102D25] bg-[#102D25] text-[#F1E8D9]"
                                : "border-[#C5A36A]/50 bg-[#FFFDF8] text-[#102D25]"
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5 text-[#C5A36A]" />}
                            <span>{c}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              <div className="sm:col-span-2">
                <label className="font-sans-editorial block text-xs font-semibold uppercase tracking-[0.18em] text-[#3C5147]">
                  A Note or Blessing for Meera &amp; Siddharth
                </label>
                <textarea
                  rows={3}
                  value={blessing}
                  onChange={(e) => setBlessing(e.target.value)}
                  placeholder="Share a memory, song request, or heartfelt blessing..."
                  className="font-sans-editorial mt-2 w-full rounded-xl border border-[#C5A36A]/45 bg-[#FFFDF8] px-4 py-3 text-sm text-[#102D25] outline-none transition-colors focus:border-[#102D25]"
                />
              </div>
            </div>

            {error && (
              <p className="font-sans-editorial mt-4 text-xs font-medium text-[#7B2747]">
                {error}
              </p>
            )}

            {submitted && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#3C5147]/35 bg-[#102D25]/10 px-4 py-3 text-sm text-[#102D25]">
                <Heart className="h-4 w-4 shrink-0 text-[#7B2747]" />
                <span>
                  Thank you! Your RSVP &amp; blessing has been inscribed in our
                  courtyard ledger.
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="font-sans-editorial mt-6 inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#102D25] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F1E8D9] shadow-lg transition-colors hover:bg-[#24162D] disabled:opacity-60"
            >
              <Send className="h-4 w-4 text-[#C5A36A]" />
              <span>{submitting ? "Sending..." : "Send Blessings & RSVP"}</span>
            </button>
          </form>

          {/* Wall of Blessings */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-baseline justify-between border-b border-[#C5A36A]/45 pb-3">
              <h3 className="font-serif-display text-2xl font-semibold text-[#24162D]">
                Keepsake Blessings
              </h3>
              <span className="font-sans-editorial text-xs uppercase tracking-[0.18em] text-[#3C5147]">
                {entries.length} Wishes
              </span>
            </div>

            <div className="max-h-[440px] space-y-4 overflow-y-auto pr-1">
              {entries.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-2xl border border-[#C5A36A]/35 bg-[#FAF3E8]/80 p-5 shadow-sm"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-serif-display text-lg font-semibold text-[#102D25]">
                      {entry.name}
                    </h4>
                    <span className="font-sans-editorial text-[11px] uppercase tracking-wider text-[#3C5147]">
                      {entry.side}
                    </span>
                  </div>
                  {entry.blessing && (
                    <p className="font-sans-editorial mt-2 text-sm italic leading-relaxed text-[#102D25]/85">
                      &ldquo;{entry.blessing}&rdquo;
                    </p>
                  )}
                  <p className="font-sans-editorial mt-2.5 text-[11px] text-[#7B2747]">
                    {entry.attending === "yes"
                      ? `Attending · ${entry.guests} ${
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
