"use client";

import React, { useEffect, useState } from "react";
import { Check, Heart, Send, Sparkles } from "lucide-react";
import { BlessingEntry, CEREMONIES, INITIAL_BLESSINGS } from "../data/kalyanamData";
import {
  KolamLotusDivider,
  KuthuvilakkuIllustration,
  SilkWaveTransition,
} from "./Illustrations";

const EVENT_NAMES = CEREMONIES.map((c) => c.title);

export default function RsvpSection() {
  const [entries, setEntries] = useState<BlessingEntry[]>(INITIAL_BLESSINGS);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    "Nalangu & Manjal Neerattu",
    "Kashi Yatra, Oonjal & Subha Muhurtham",
    "Kalyana Virundhu & Starlight Reception",
  ]);
  const [dietary, setDietary] = useState("Sattvic Vegetarian");
  const [blessing, setBlessing] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedEntry, setSubmittedEntry] = useState<BlessingEntry | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/rsvp?site=meera-karthik-wedding")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.entries && Array.isArray(data.entries)) {
          setEntries(data.entries);
        }
      })
      .catch(() => {
        // Fallback to initial blessings
      });
    return () => {
      active = false;
    };
  }, []);

  function toggleEvent(title: string) {
    setSelectedEvents((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim()) {
      setErrorMsg("Please share your name so both families can welcome you.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp?site=meera-karthik-wedding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          relation,
          attending,
          guests,
          events: selectedEvents,
          dietary,
          blessing,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "Could not record your blessing right now.");
      } else {
        if (Array.isArray(data.entries)) {
          setEntries(data.entries);
        }
        setSubmittedEntry(data.entry ?? null);
        setName("");
        setRelation("");
        setBlessing("");
      }
    } catch {
      setErrorMsg("Network pause — please try once more.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="rsvp" className="relative overflow-hidden">
      <SilkWaveTransition
        topColor="#FFF9EE"
        bottomColor="#881337"
        zariColor="#FACC15"
      />

      <div className="surface-kumkum-crimson text-[#FFF9EE] pt-16 sm:pt-24 pb-24 px-5 sm:px-10 relative">
        <div className="max-w-5xl mx-auto">
          {/* Header with Brass Lamp Accent */}
          <div className="flex flex-col items-center text-center">
            <KuthuvilakkuIllustration className="w-16 h-32 mb-2 drop-shadow-[0_10px_24px_rgba(250,204,21,0.35)]" />
            <p className="font-devanagari text-lg sm:text-xl text-[#FDE047] mb-2">
              ॥ आशीर्वाद एवं उपस्थिति ॥
            </p>
            <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight leading-none">
              Blessings &amp; RSVP
            </h2>
            <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#FEF3C7]/90 max-w-2xl">
              Kindly share your presence and warm Ashirwad by 10 January 2028 so we may reserve your banana leaf and jasmine welcome.
            </p>
          </div>

          {/* Open Borderless Invitation Form — ZERO CARDS */}
          <form onSubmit={handleSubmit} className="mt-14 space-y-9">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-xs uppercase tracking-[0.26em] font-bold text-[#FDE047]"
                >
                  Your Full Name *
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Smt. Gayathri & Shri Ramesh Iyer"
                  className="mt-2 w-full bg-transparent border-b-2 border-[#FDE047]/45 focus:border-[#FACC15] py-3 text-lg sm:text-xl text-[#FFF9EE] placeholder:text-[#FEF3C7]/45 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="guest-relation"
                  className="block text-xs uppercase tracking-[0.26em] font-bold text-[#FDE047]"
                >
                  Family / City / Relation
                </label>
                <input
                  id="guest-relation"
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="e.g. Bride's Cousin · Mumbai"
                  className="mt-2 w-full bg-transparent border-b-2 border-[#FDE047]/45 focus:border-[#FACC15] py-3 text-lg sm:text-xl text-[#FFF9EE] placeholder:text-[#FEF3C7]/45 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Attendance & Party Size */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
              <div className="md:col-span-6">
                <span className="block text-xs uppercase tracking-[0.26em] font-bold text-[#FDE047] mb-3">
                  Will You Join Us in Mylapore?
                </span>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-wide transition-all cursor-pointer ${
                      attending === "yes"
                        ? "bg-[#FACC15] text-[#2C100B] shadow-lg scale-[1.02]"
                        : "border border-[#FDE047]/50 text-[#FFF9EE] hover:bg-[#FFF9EE]/10"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    Joyfully Attending
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-wide transition-all cursor-pointer ${
                      attending === "no"
                        ? "bg-[#FACC15] text-[#2C100B] shadow-lg scale-[1.02]"
                        : "border border-[#FDE047]/50 text-[#FFF9EE] hover:bg-[#FFF9EE]/10"
                    }`}
                  >
                    <Heart className="w-4 h-4" />
                    Blessings from Afar
                  </button>
                </div>
              </div>

              {attending === "yes" && (
                <>
                  <div className="md:col-span-3">
                    <label
                      htmlFor="guest-count"
                      className="block text-xs uppercase tracking-[0.26em] font-bold text-[#FDE047]"
                    >
                      Guests Attending
                    </label>
                    <select
                      id="guest-count"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-2 w-full bg-[#691216] border-b-2 border-[#FDE047]/55 py-3 px-2 text-lg text-[#FFF9EE] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-3">
                    <label
                      htmlFor="guest-dietary"
                      className="block text-xs uppercase tracking-[0.26em] font-bold text-[#FDE047]"
                    >
                      Virundhu Preference
                    </label>
                    <select
                      id="guest-dietary"
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      className="mt-2 w-full bg-[#691216] border-b-2 border-[#FDE047]/55 py-3 px-2 text-base text-[#FFF9EE] focus:outline-none"
                    >
                      <option value="Sattvic Vegetarian">Sattvic Vegetarian</option>
                      <option value="Jain / No Onion-Garlic">Jain / No Onion-Garlic</option>
                      <option value="Vegan / Dairy-Free">Vegan / Dairy-Free</option>
                      <option value="No Restrictions">No Restrictions</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {/* Ceremonies Pills */}
            {attending === "yes" && (
              <div>
                <span className="block text-xs uppercase tracking-[0.26em] font-bold text-[#FDE047] mb-3">
                  Celebrations You Will Attend
                </span>
                <div className="flex flex-wrap gap-3">
                  {EVENT_NAMES.map((evTitle) => {
                    const active = selectedEvents.includes(evTitle);
                    return (
                      <button
                        key={evTitle}
                        type="button"
                        onClick={() => toggleEvent(evTitle)}
                        className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                          active
                            ? "bg-[#15803D] text-[#FFF9EE] ring-2 ring-[#FDE047]"
                            : "border border-[#FDE047]/45 text-[#FEF3C7]/85 hover:bg-[#FFF9EE]/10"
                        }`}
                      >
                        {active ? "✦ " : ""}
                        {evTitle}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Heartfelt Blessing Message */}
            <div>
              <label
                htmlFor="guest-blessing"
                className="block text-xs uppercase tracking-[0.26em] font-bold text-[#FDE047]"
              >
                Your Ashirwad &amp; Note for Meera &amp; Karthik
              </label>
              <textarea
                id="guest-blessing"
                rows={3}
                value={blessing}
                onChange={(e) => setBlessing(e.target.value)}
                placeholder="Write a warm blessing, memory, or song request for the Nadaswaram & reception..."
                className="mt-2 w-full bg-transparent border-b-2 border-[#FDE047]/45 focus:border-[#FACC15] py-3 text-lg text-[#FFF9EE] placeholder:text-[#FEF3C7]/45 focus:outline-none resize-none transition-colors"
              />
            </div>

            {errorMsg && (
              <p className="text-sm font-semibold text-[#FDE047]">{errorMsg}</p>
            )}

            {submittedEntry && (
              <div className="py-5 border-y border-[#FACC15]/70 text-center space-y-1">
                <p className="font-display font-bold text-2xl sm:text-3xl text-[#FDE047] inline-flex items-center gap-2">
                  <Sparkles className="w-6 h-6" />
                  Nandri, {submittedEntry.name}!
                </p>
                <p className="font-editorial italic text-lg sm:text-xl text-[#FFF9EE]">
                  Your Ashirwad has been woven into our wedding scroll below.
                </p>
              </div>
            )}

            <div className="pt-2 flex justify-center sm:justify-start">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FACC15] via-[#F59E0B] to-[#EA580C] px-10 py-4 text-sm sm:text-base uppercase tracking-[0.22em] font-black text-[#2C100B] shadow-[0_14px_38px_rgba(245,158,11,0.4)] hover:scale-[1.03] active:scale-[0.98] transition-transform disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting ? "Sending Ashirwad..." : "Send Ashirwad & Confirm RSVP"}
              </button>
            </div>
          </form>

          {/* Flowing Wall of Guest Blessings — NO CARDS */}
          <div className="mt-20 pt-8">
            <KolamLotusDivider color="#FBBF24" accent="#FACC15" />
            <h3 className="mt-6 text-center font-display font-black text-3xl sm:text-5xl text-[#FEF08A]">
              Scroll of Family Blessings
            </h3>

            <div className="mt-10 divide-y divide-[#FBBF24]/25">
              {entries.map((item) => (
                <article
                  key={item.id}
                  className="py-7 sm:py-9 flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-10"
                >
                  <div className="sm:w-1/3 shrink-0">
                    <p className="font-display font-bold text-xl sm:text-2xl text-[#FFF9EE]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] font-semibold text-[#FDE047]">
                      {item.relation}
                    </p>
                    <p className="mt-2 text-xs text-[#FEF3C7]/75">
                      {item.attending === "yes"
                        ? `Attending · ${item.guests} ${item.guests === 1 ? "Guest" : "Guests"}`
                        : "Sending Blessings from Afar"}{" "}
                      · {item.createdAt}
                    </p>
                  </div>

                  <div className="sm:w-2/3">
                    <p className="font-editorial italic text-xl sm:text-2xl leading-relaxed text-[#FFF9EE]/95">
                      &ldquo;{item.blessing}&rdquo;
                    </p>
                    {item.events.length > 0 && (
                      <p className="mt-2 text-xs tracking-wider uppercase text-[#FEF08A]/80">
                        Joining: {item.events.join(" · ")}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
