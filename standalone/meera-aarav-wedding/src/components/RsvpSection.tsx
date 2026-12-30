"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check, Minus, Plus, RotateCcw } from "lucide-react";
import { weddingConfig, type EventId } from "@/data/wedding";
import { cn } from "@/lib/utils";
import { CornerFlourish, TextMaskReveal } from "./WatercolorReveal";
import { GoldDivider } from "./GoldDivider";

interface RsvpSubmission {
  name: string;
  contact: string;
  attending: "yes" | "no";
  guests: number;
  events: EventId[];
  dietary: "Vegetarian" | "Jain" | "Vegan" | "No Preference";
  note: string;
  submittedAt: string;
}

const STORAGE_KEY = "aaiyeji_24_rsvp_v1";

export function RsvpSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [events, setEvents] = useState<EventId[]>(["haldi", "mehendi", "sangeet", "mandap"]);
  const [dietary, setDietary] = useState<RsvpSubmission["dietary"]>("Vegetarian");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<RsvpSubmission | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setSubmitted(JSON.parse(saved) as RsvpSubmission);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleEvent = (id: EventId) => {
    setEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please share your full name so we can reserve your invitation card.");
      return;
    }
    if (!contact.trim()) {
      setError("Please include an email address or phone number for concierge updates.");
      return;
    }
    if (attending === "yes" && events.length === 0) {
      setError("Please select at least one celebration you plan to attend.");
      return;
    }

    setError("");
    const payload: RsvpSubmission = {
      name: name.trim(),
      contact: contact.trim(),
      attending,
      guests: attending === "yes" ? guests : 0,
      events: attending === "yes" ? events : [],
      dietary,
      note: note.trim(),
      submittedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
    setSubmitted(payload);
  };

  const handleReset = () => {
    if (submitted) {
      setName(submitted.name);
      setContact(submitted.contact);
      setAttending(submitted.attending);
      setGuests(submitted.guests || 2);
      setEvents(submitted.events.length ? submitted.events : ["haldi", "mehendi", "sangeet", "mandap"]);
      setDietary(submitted.dietary);
      setNote(submitted.note);
    }
    setSubmitted(null);
  };

  return (
    <section id="rsvp" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-sage-deep sm:text-[11px]">
            Répondez S’il Vous Plaît
          </p>
          <TextMaskReveal>
            <h2 className="mt-2 font-script text-5xl text-espresso sm:text-6xl md:text-7xl">
              Kindly RSVP
            </h2>
          </TextMaskReveal>
          <p className="mt-2 font-serif text-lg italic text-espresso-muted">
            {weddingConfig.invitation.rsvpBy}
          </p>
          <GoldDivider variant="minimal" className="py-5" />
        </div>

        <div className="stationery-frame relative overflow-hidden rounded-[28px] bg-ivory px-6 py-12 sm:px-12 sm:py-16">
          <CornerFlourish
            src={weddingConfig.assets.corners.scallopedGold}
            position="top-left"
            className="w-20 opacity-85 sm:w-32"
          />
          <CornerFlourish
            src={weddingConfig.assets.corners.scallopedGold}
            position="top-right"
            flipX
            className="w-20 opacity-85 sm:w-32"
          />

          <AnimatePresence mode="wait">
            {submitted ? (
              <m.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 flex flex-col items-center py-6 text-center"
              >
                {/* Animated wax-seal stamp confirmation */}
                <m.div
                  initial={{ scale: 1.55, opacity: 0, rotate: -18 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.1 }}
                  className="wax-seal-surface flex h-24 w-24 items-center justify-center rounded-full"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-ivory/45 text-ivory">
                    <Check className="h-8 w-8 stroke-[1.8]" />
                  </div>
                </m.div>

                <p className="mt-6 font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-sage-deep">
                  Sealed With Gratitude
                </p>
                <h3 className="mt-2 font-script text-4xl text-espresso sm:text-5xl">
                  Thank you, {submitted.name.split(" ")[0]}
                </h3>
                <p className="mt-3 max-w-md font-serif text-lg leading-relaxed text-espresso-muted">
                  {submitted.attending === "yes"
                    ? `We cannot wait to welcome ${submitted.guests} ${submitted.guests === 1 ? "guest" : "guests"} to Samode Palace Gardens for ${submitted.events.length} ${submitted.events.length === 1 ? "celebration" : "celebrations"}.`
                    : "Your warm blessings mean the world to us. You will be dearly missed in the gardens."}
                </p>

                {submitted.attending === "yes" && (
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {submitted.events.map((id) => {
                      const ev = weddingConfig.events.find((x) => x.id === id);
                      return ev ? (
                        <span
                          key={id}
                          className="rounded-full border border-gold/40 bg-parchment px-3.5 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-espresso"
                        >
                          {ev.title.split(" ")[0]}
                        </span>
                      ) : null;
                    })}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/45 px-5 py-2 font-sans text-[10px] uppercase tracking-[0.22em] text-espresso-muted transition hover:border-gold hover:bg-parchment hover:text-espresso"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Edit Response</span>
                </button>
              </m.div>
            ) : (
              <m.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="relative z-20 space-y-7 pt-4"
                noValidate
              >
                {/* Attendance toggle */}
                <fieldset>
                  <legend className="mb-3 block text-center font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-espresso-soft">
                    Will you join us?
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { value: "yes" as const, label: "Joyfully Accepts" },
                      { value: "no" as const, label: "Regretfully Declines" },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setAttending(opt.value)}
                        aria-pressed={attending === opt.value}
                        className={cn(
                          "rounded-full border px-5 py-3 font-display text-xs uppercase tracking-[0.2em] transition",
                          attending === opt.value
                            ? "border-gold bg-espresso text-ivory shadow-card"
                            : "border-gold/35 bg-parchment/45 text-espresso-muted hover:border-gold hover:text-espresso"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Name & Contact */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-espresso-soft"
                    >
                      Full Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Priya Sharma"
                      className="w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 font-serif text-lg text-espresso placeholder:text-espresso-soft/55 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rsvp-contact"
                      className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-espresso-soft"
                    >
                      Email or WhatsApp *
                    </label>
                    <input
                      id="rsvp-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98xxx xxxxx"
                      className="w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 font-serif text-lg text-espresso placeholder:text-espresso-soft/55 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                      required
                    />
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {attending === "yes" && (
                    <m.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35 }}
                      className="space-y-6 overflow-hidden"
                    >
                      {/* Celebrations selector */}
                      <fieldset>
                        <legend className="mb-3 block font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-espresso-soft">
                          Celebrations Attending
                        </legend>
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                          {weddingConfig.events.map((ev) => {
                            const active = events.includes(ev.id);
                            return (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => toggleEvent(ev.id)}
                                aria-pressed={active}
                                className={cn(
                                  "flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition",
                                  active
                                    ? "border-sage bg-sage/12 text-sage-deep"
                                    : "border-gold/25 bg-ivory text-espresso-soft hover:border-gold/60"
                                )}
                              >
                                {active && <Check className="h-3.5 w-3.5 text-sage-deep" />}
                                <span>{ev.title.split(" ")[0]}</span>
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      {/* Guest count & dietary preference */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <span className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-espresso-soft">
                            Number of Guests
                          </span>
                          <div className="inline-flex w-full items-center justify-between rounded-xl border border-gold/35 bg-ivory px-3 py-2">
                            <button
                              type="button"
                              onClick={() => setGuests((g) => Math.max(1, g - 1))}
                              aria-label="Decrease guest count"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 text-espresso transition hover:bg-parchment"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-display text-lg text-espresso">{guests}</span>
                            <button
                              type="button"
                              onClick={() => setGuests((g) => Math.min(10, g + 1))}
                              aria-label="Increase guest count"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 text-espresso transition hover:bg-parchment"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="rsvp-diet"
                            className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-espresso-soft"
                          >
                            Dietary Preference
                          </label>
                          <select
                            id="rsvp-diet"
                            value={dietary}
                            onChange={(e) => setDietary(e.target.value as RsvpSubmission["dietary"])}
                            className="w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 font-serif text-lg text-espresso focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                          >
                            <option value="Vegetarian">Vegetarian</option>
                            <option value="Jain">Jain</option>
                            <option value="Vegan">Vegan</option>
                            <option value="No Preference">No Preference</option>
                          </select>
                        </div>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>

                {/* Blessing / Message */}
                <div>
                  <label
                    htmlFor="rsvp-note"
                    className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-espresso-soft"
                  >
                    A Note or Blessing (Optional)
                  </label>
                  <textarea
                    id="rsvp-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share a wish, song request, or arrival detail..."
                    className="w-full resize-none rounded-xl border border-gold/35 bg-ivory px-4 py-3 font-serif text-lg text-espresso placeholder:text-espresso-soft/55 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-center font-sans text-xs text-red-800/90">
                    {error}
                  </p>
                )}

                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    className="wax-seal-surface inline-flex items-center justify-center rounded-full px-10 py-3.5 font-display text-xs uppercase tracking-[0.28em] text-ivory transition duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
                  >
                    Seal &amp; Send RSVP
                  </button>
                </div>
              </m.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
