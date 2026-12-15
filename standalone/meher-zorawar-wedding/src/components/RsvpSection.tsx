"use client";

import React, { useEffect, useState } from "react";
import { Check, Drum, Heart, Music, Send, Sparkles } from "lucide-react";
import {
  INITIAL_BLESSINGS,
  PUNJABI_EVENTS,
  RsvpBlessing,
} from "@/data/punjabiWeddingData";
import { playDholAndTumbi } from "./AmbientDholEffects";
import { PhulkariCrest, PhulkariDiamondDivider } from "./PunjabiOrnament";

const SIDES: RsvpBlessing["side"][] = [
  "Bride · Gill Family",
  "Groom · Sandhu Family",
  "Yaar & Dost",
];

export default function RsvpSection() {
  const [blessings, setBlessings] = useState<RsvpBlessing[]>(INITIAL_BLESSINGS);
  const [name, setName] = useState("");
  const [side, setSide] = useState<RsvpBlessing["side"]>("Yaar & Dost");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [selectedCeremonies, setSelectedCeremonies] = useState<string[]>(
    PUNJABI_EVENTS.map((c) => c.title)
  );
  const [bhangraTrack, setBhangraTrack] = useState("");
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
      setErrorNote("Kindly enter your name or family name before sending.");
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
          bhangraTrack: bhangraTrack.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorNote(data?.error || "Unable to save your RSVP.");
      } else {
        if (Array.isArray(data?.entries)) {
          setBlessings(data.entries);
        }
        setStatusNote(
          attending === "yes"
            ? "Balle Balle! Your Shagun RSVP is confirmed—we're warming up the dhol for you!"
            : "Your warm blessings & love are treasured on our Ashirwad Wall."
        );
        try {
          const AudioCtor =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          playDholAndTumbi(new AudioCtor());
        } catch {
          // Ignore
        }
        setName("");
        setBhangraTrack("");
        setMessage("");
      }
    } catch {
      setErrorNote("Could not connect right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-saffron-chunri py-20 sm:py-26 text-khaddar"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block rounded-full bg-phulkari px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-sarson">
            Kindly RSVP Before 1 October 2027
          </span>
          <h2 className="mt-3 font-festive text-4xl sm:text-5xl text-khaddar">
            Shagun Envelope &amp; Bhangra RSVP
          </h2>
          <PhulkariDiamondDivider className="mt-3 w-52 h-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Shagun Envelope Form */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] bg-khaddar text-ink shadow-[0_28px_80px_rgba(0,0,0,0.3)]">
              <div className="phulkari-border-strip w-full" aria-hidden="true" />
              <div className="p-7 sm:p-10">
                <div className="flex items-center justify-between border-b border-phulkari/15 pb-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-bagh">
                      Gill &amp; Sandhu Hospitality Desk
                    </p>
                    <h3 className="mt-1 font-festive text-2xl sm:text-3xl text-phulkari">
                      Confirm Your Presence
                    </h3>
                  </div>
                  <PhulkariCrest className="h-12 w-12 text-phulkari shrink-0" />
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="p-rsvp-name"
                      className="block text-xs font-bold uppercase tracking-[0.18em] text-ink/75"
                    >
                      Name / Family Name
                    </label>
                    <input
                      id="p-rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Simran & Harjot Grewal"
                      className="mt-2 w-full rounded-xl border border-phulkari/25 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-phulkari focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ink/75">
                      Joining From
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SIDES.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSide(option)}
                          className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                            side === option
                              ? "border-phulkari bg-phulkari text-khaddar shadow-sm"
                              : "border-phulkari/25 bg-white text-ink/80 hover:border-phulkari"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ink/75">
                        Attendance
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setAttending("yes")}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-all cursor-pointer ${
                            attending === "yes"
                              ? "border-bagh bg-bagh text-khaddar"
                              : "border-phulkari/25 bg-white text-ink/75"
                          }`}
                        >
                          Coming!
                        </button>
                        <button
                          type="button"
                          onClick={() => setAttending("no")}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-all cursor-pointer ${
                            attending === "no"
                              ? "border-chooda bg-chooda text-khaddar"
                              : "border-phulkari/25 bg-white text-ink/75"
                          }`}
                        >
                          Sending Love
                        </button>
                      </div>
                    </div>

                    {attending === "yes" && (
                      <div>
                        <label
                          htmlFor="p-rsvp-guests"
                          className="block text-xs font-bold uppercase tracking-[0.18em] text-ink/75"
                        >
                          Family Count
                        </label>
                        <select
                          id="p-rsvp-guests"
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="mt-2 w-full rounded-xl border border-phulkari/25 bg-white px-4 py-2.5 text-sm text-ink focus:border-phulkari focus:outline-none"
                        >
                          {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {attending === "yes" && (
                    <>
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ink/75">
                          Celebrations You&apos;ll Join
                        </span>
                        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {PUNJABI_EVENTS.map((c) => {
                            const checked = selectedCeremonies.includes(c.title);
                            return (
                              <button
                                key={c.id}
                                type="button"
                                onClick={() => toggleCeremony(c.title)}
                                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-all cursor-pointer ${
                                  checked
                                    ? "border-phulkari bg-phulkari/10 text-phulkari font-semibold"
                                    : "border-phulkari/20 bg-white text-ink/70"
                                }`}
                              >
                                <span
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                    checked
                                      ? "border-phulkari bg-phulkari text-khaddar"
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

                      <div>
                        <label
                          htmlFor="p-rsvp-track"
                          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ink/75"
                        >
                          <Music className="h-3.5 w-3.5 text-phulkari" />
                          Favorite Bhangra / Gidda Track for the DJ
                        </label>
                        <input
                          id="p-rsvp-track"
                          type="text"
                          value={bhangraTrack}
                          onChange={(e) => setBhangraTrack(e.target.value)}
                          placeholder="e.g., Sadi Gali or London Thumakda"
                          className="mt-2 w-full rounded-xl border border-phulkari/25 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-phulkari focus:outline-none"
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label
                      htmlFor="p-rsvp-msg"
                      className="block text-xs font-bold uppercase tracking-[0.18em] text-ink/75"
                    >
                      Ashirwad &amp; Warm Wishes
                    </label>
                    <textarea
                      id="p-rsvp-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write a blessing or fun memory for Meher & Zorawar..."
                      className="mt-2 w-full rounded-xl border border-phulkari/25 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-phulkari focus:outline-none"
                    />
                  </div>

                  {errorNote && (
                    <p className="rounded-xl bg-chooda/10 px-4 py-2.5 text-xs font-semibold text-chooda">
                      {errorNote}
                    </p>
                  )}

                  {statusNote && (
                    <div className="rounded-xl border border-bagh/30 bg-bagh/10 px-4 py-3 text-xs sm:text-sm font-semibold text-bagh flex items-center gap-2">
                      <Sparkles className="h-4 w-4 shrink-0" />
                      <span>{statusNote}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-phulkari px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-khaddar shadow-lg hover:bg-phulkari-deep disabled:opacity-60 transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? "Sealing Shagun..." : "Send Ashirwad & RSVP"}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Right: Live Ashirwad & Boliyan Wall */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-lassi">
                  Family &amp; Friends Wall
                </p>
                <h3 className="font-festive text-3xl text-khaddar">
                  Ashirwad &amp; Wishes
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-phulkari px-3.5 py-1 text-xs font-semibold text-khaddar">
                <Drum className="h-3.5 w-3.5 text-sarson" />
                {blessings.length}
              </span>
            </div>

            <div className="space-y-4 max-h-[640px] overflow-y-auto pr-1">
              {blessings.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-2xl bg-khaddar p-5 text-ink shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-phulkari">
                        {entry.name}
                      </h4>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bagh">
                        {entry.side}
                        {entry.attending === "yes" && entry.guests > 0
                          ? ` · ${entry.guests} ${entry.guests === 1 ? "Guest" : "Guests"}`
                          : " · Sending Blessings"}
                      </p>
                    </div>
                    <Heart className="h-4 w-4 shrink-0 fill-chooda text-chooda" />
                  </div>

                  {entry.message && (
                    <p className="mt-3 font-editorial italic text-base text-ink/85 leading-relaxed">
                      “{entry.message}”
                    </p>
                  )}

                  {entry.bhangraTrack && (
                    <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sarson/25 px-3 py-1 text-[11px] font-semibold text-phulkari-deep">
                      <Music className="h-3 w-3 text-phulkari" />
                      {entry.bhangraTrack}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
