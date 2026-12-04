"use client";

import React, { useState } from "react";
import { Check, Flame, Sparkles } from "lucide-react";
import { LanternRsvp } from "../data/mosaicWeddingData";
import { ArchitecturalDivider, BrassDiyaFlame } from "./GeometricMotifs";

const EVENT_OPTIONS = ["Mehendi", "Sangeet", "Haldi", "Pheras"];
const DIETARY_OPTIONS = [
  "No Restrictions",
  "Traditional Vegetarian",
  "Jain / Saatvik",
  "Vegan",
];

export function LanternRsvpSection({
  initialLanterns,
}: {
  initialLanterns: LanternRsvp[];
}) {
  const [lanterns, setLanterns] = useState<LanternRsvp[]>(initialLanterns);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState<number>(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    "Mehendi",
    "Sangeet",
    "Haldi",
    "Pheras",
  ]);
  const [dietary, setDietary] = useState<string>("Traditional Vegetarian");
  const [blessing, setBlessing] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const toggleEvent = (evt: string) => {
    setSelectedEvents((prev) =>
      prev.includes(evt) ? prev.filter((item) => item !== evt) : [...prev, evt]
    );
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setFeedback({
        type: "error",
        text: "Please enter your name or family name before lighting your courtyard diya.",
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/rsvp?site=ananya-kabir-wedding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          relation: relation.trim() || "Invited Guest",
          attending,
          guests,
          events: attending === "yes" ? selectedEvents : [],
          dietary: attending === "yes" ? dietary : undefined,
          blessing: blessing.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setFeedback({
          type: "error",
          text: data?.error || "Could not record your RSVP right now.",
        });
      } else {
        if (Array.isArray(data?.entries)) {
          setLanterns(data.entries);
        }
        setFeedback({
          type: "success",
          text:
            attending === "yes"
              ? `A brass courtyard lamp now glows in honor of ${name.trim()} — see you in Jaipur.`
              : `Thank you, ${name.trim()}. Your warm blessings have been lit beside Ananya & Kabir.`,
        });
        setName("");
        setRelation("");
        setBlessing("");
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network hiccup while saving your response. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const totalGuestsAttending = lanterns.reduce(
    (sum, item) => sum + (item.attending === "yes" ? item.guests : 0),
    0
  );

  return (
    <section
      id="lantern-rsvp"
      className="relative w-full mosaic-sapphire-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ArchitecturalDivider label="Kindly Reply By 15 November 2027" />

        <div className="mt-10 text-center">
          <p className="text-[11px] font-medium tracking-[0.36em] uppercase text-[#DFB164]/85">
            RSVP & Interactive Courtyard Diya Wall
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-wide text-[#F5EFE3] sm:text-5xl">
            Light a Lamp for Ananya &amp; Kabir
          </h2>
          <p className="font-editorial mx-auto mt-4 max-w-2xl text-base italic text-[#E6DDD0]/80 sm:text-lg">
            Confirm your presence across the three winter celebrations and leave
            a blessing beneath Jaipur’s starry domes.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cardless Hairline Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 border-t border-b border-[#DFB164]/30 py-8 lg:col-span-6"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-[11px] font-medium tracking-[0.26em] uppercase text-[#DFB164]"
                >
                  Guest or Family Name *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav & Meera Kulkarni"
                  className="mt-2 w-full border-b border-[#DFB164]/35 bg-transparent px-1 py-2.5 text-sm text-[#F5EFE3] placeholder:text-[#E6DDD0]/35 focus:border-[#DFB164] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="rsvp-relation"
                  className="block text-[11px] font-medium tracking-[0.26em] uppercase text-[#DFB164]"
                >
                  City / Relationship
                </label>
                <input
                  id="rsvp-relation"
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="e.g. Pune · Family Friend"
                  className="mt-2 w-full border-b border-[#DFB164]/35 bg-transparent px-1 py-2.5 text-sm text-[#F5EFE3] placeholder:text-[#E6DDD0]/35 focus:border-[#DFB164] focus:outline-none"
                />
              </div>
            </div>

            {/* Attendance Choice */}
            <div>
              <span className="block text-[11px] font-medium tracking-[0.26em] uppercase text-[#DFB164]">
                Will You Join Us in Jaipur?
              </span>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttending("yes")}
                  className={`flex items-center justify-center gap-2 border px-4 py-3 text-xs font-medium tracking-[0.2em] uppercase transition-all ${
                    attending === "yes"
                      ? "border-[#DFB164] bg-[#DFB164] text-[#071324]"
                      : "border-[#DFB164]/35 text-[#F5EFE3] hover:border-[#DFB164]"
                  }`}
                >
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttending("no")}
                  className={`flex items-center justify-center gap-2 border px-4 py-3 text-xs font-medium tracking-[0.2em] uppercase transition-all ${
                    attending === "no"
                      ? "border-[#DFB164] bg-[#DFB164] text-[#071324]"
                      : "border-[#DFB164]/35 text-[#F5EFE3] hover:border-[#DFB164]"
                  }`}
                >
                  Blessing From Afar
                </button>
              </div>
            </div>

            {attending === "yes" ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-[11px] font-medium tracking-[0.26em] uppercase text-[#DFB164]"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="rsvp-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-2 w-full border-b border-[#DFB164]/35 bg-[#08172B] px-2 py-2.5 text-sm text-[#F5EFE3] focus:border-[#DFB164] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-dietary"
                      className="block text-[11px] font-medium tracking-[0.26em] uppercase text-[#DFB164]"
                    >
                      Dining Preference
                    </label>
                    <select
                      id="rsvp-dietary"
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      className="mt-2 w-full border-b border-[#DFB164]/35 bg-[#08172B] px-2 py-2.5 text-sm text-[#F5EFE3] focus:border-[#DFB164] focus:outline-none"
                    >
                      {DIETARY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-medium tracking-[0.26em] uppercase text-[#DFB164]">
                    Gatherings Attending
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {EVENT_OPTIONS.map((evt) => {
                      const active = selectedEvents.includes(evt);
                      return (
                        <button
                          key={evt}
                          type="button"
                          onClick={() => toggleEvent(evt)}
                          className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs tracking-[0.18em] uppercase transition-all ${
                            active
                              ? "border-[#DFB164] bg-[#DFB164]/20 text-[#F5EFE3]"
                              : "border-[#DFB164]/25 text-[#E6DDD0]/60 hover:border-[#DFB164]/60"
                          }`}
                        >
                          {active ? (
                            <Check className="h-3 w-3 text-[#DFB164]" />
                          ) : null}
                          {evt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : null}

            <div>
              <label
                htmlFor="rsvp-blessing"
                className="block text-[11px] font-medium tracking-[0.26em] uppercase text-[#DFB164]"
              >
                Write an Ashirwad / Note for the Couple
              </label>
              <textarea
                id="rsvp-blessing"
                rows={3}
                value={blessing}
                onChange={(e) => setBlessing(e.target.value)}
                placeholder="Share a memory, song request for the Sangeet floor, or blessing..."
                className="mt-2 w-full border-b border-[#DFB164]/35 bg-transparent px-1 py-2 text-sm text-[#F5EFE3] placeholder:text-[#E6DDD0]/35 focus:border-[#DFB164] focus:outline-none"
              />
            </div>

            {feedback ? (
              <p
                className={`border-l-2 pl-3 text-sm ${
                  feedback.type === "success"
                    ? "border-[#63C7C0] text-[#B8EDE8]"
                    : "border-[#E09C5C] text-[#F4C79B]"
                }`}
              >
                {feedback.text}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2.5 bg-[#DFB164] px-6 py-3.5 text-xs font-semibold tracking-[0.28em] uppercase text-[#071324] transition-all hover:bg-[#EBBE74] disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {submitting
                ? "Lighting Your Courtyard Lamp..."
                : "Confirm RSVP & Light Diya"}
            </button>
          </form>

          {/* Live Illuminated Diya Ledger — Hairline List */}
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between border-b border-[#DFB164]/30 pb-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#DFB164]">
                  Courtyard Constellation
                </p>
                <h3 className="font-display mt-1 text-2xl text-[#F5EFE3]">
                  Illuminated Blessings ({lanterns.length})
                </h3>
              </div>
              <span className="text-xs tracking-[0.2em] uppercase text-[#63C7C0]">
                {totalGuestsAttending} Guests Confirmed
              </span>
            </div>

            <div className="divide-y divide-[#DFB164]/20">
              {lanterns.slice(0, 6).map((item) => (
                <div key={item.id} className="flex gap-4 py-5">
                  <BrassDiyaFlame lit={item.attending === "yes"} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-medium text-[#F5EFE3]">
                        {item.name}
                      </h4>
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[#DFB164]/80">
                        {item.attending === "yes"
                          ? `${item.guests} ${
                              item.guests === 1 ? "Guest" : "Guests"
                            } · ${item.events.join(" / ")}`
                          : "Blessings From Afar"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#E6DDD0]/60">
                      {item.relation} · {item.createdAt}
                    </p>
                    <p className="font-editorial mt-2 text-sm leading-relaxed italic text-[#F5EFE3]/90">
                      “{item.blessing}”
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
