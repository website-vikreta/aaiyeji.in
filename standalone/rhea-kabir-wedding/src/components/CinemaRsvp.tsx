"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check, Minus, Plus, RotateCcw } from "lucide-react";
import { weddingData } from "@/data/wedding";
import { cn } from "@/lib/utils";
import { CinemaTitleReveal } from "./CinemaTitleReveal";

interface RsvpRecord {
  name: string;
  attending: "yes" | "no";
  guests: number;
  note: string;
}

const KEY = "aaiyeji_25_rsvp_v1";

export function CinemaRsvp() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<RsvpRecord | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setSaved(JSON.parse(raw) as RsvpRecord);
    } catch {
      // ignore
    }
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your full name to confirm your seat.");
      return;
    }
    setError("");
    const rec: RsvpRecord = {
      name: name.trim(),
      attending,
      guests: attending === "yes" ? guests : 0,
      note: note.trim(),
    };
    try {
      window.localStorage.setItem(KEY, JSON.stringify(rec));
    } catch {
      // ignore
    }
    setSaved(rec);
  };

  const reset = () => {
    if (saved) {
      setName(saved.name);
      setAttending(saved.attending);
      setGuests(saved.guests || 2);
      setNote(saved.note);
    }
    setSaved(null);
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden border-t border-champagne/20 bg-navy-deep py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/5 blur-[110px]"
      />

      <div className="relative mx-auto max-w-2xl px-6 sm:px-8">
        <div className="text-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.42em] text-champagne">
            Your Seat Awaits
          </p>
          <CinemaTitleReveal>
            <h2 className="cinema-title-gold mt-3 font-display text-4xl tracking-[0.18em] uppercase sm:text-6xl">
              RSVP
            </h2>
          </CinemaTitleReveal>
          <p className="mt-3 font-serif text-lg italic text-ivory-muted">
            {weddingData.invitation.rsvpDeadline}
          </p>
        </div>

        <div className="mt-14">
          <AnimatePresence mode="wait">
            {saved ? (
              <m.div
                key="done"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                className="border border-champagne/30 bg-navy/70 px-8 py-14 text-center"
              >
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                  <img
                    src={weddingData.assets.ornaments.rosette}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full opacity-90 drop-shadow-[0_0_20px_rgba(214,184,120,0.4)]"
                  />
                  <Check className="absolute h-7 w-7 text-navy-deep stroke-[2.2]" />
                </div>

                <p className="mt-6 font-sans text-[10px] uppercase tracking-[0.36em] text-champagne">
                  Response Recorded
                </p>
                <h3 className="mt-2 font-display text-2xl tracking-[0.12em] text-ivory uppercase sm:text-3xl">
                  Thank you, {saved.name.split(" ")[0]}
                </h3>
                <p className="mx-auto mt-3 max-w-md font-serif text-lg leading-relaxed text-ivory-muted">
                  {saved.attending === "yes"
                    ? `Your place for ${saved.guests} ${saved.guests === 1 ? "guest" : "guests"} is reserved beneath the lanterns of Lake Pichola.`
                    : "Thank you for letting us know. You will be warmly remembered throughout the celebration."}
                </p>

                <button
                  type="button"
                  onClick={reset}
                  className="mt-8 inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.26em] text-champagne transition hover:text-champagne-bright"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Amend Response</span>
                </button>
              </m.div>
            ) : (
              <m.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={onSubmit}
                className="space-y-10"
                noValidate
              >
                {/* Name input — minimal bottom hairline */}
                <div>
                  <label
                    htmlFor="cinema-rsvp-name"
                    className="block font-sans text-[10px] uppercase tracking-[0.32em] text-champagne/85"
                  >
                    Guest Name *
                  </label>
                  <input
                    id="cinema-rsvp-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-2 w-full border-0 border-b border-champagne/35 bg-transparent pb-3 font-serif text-2xl text-ivory placeholder:text-ivory-dim/55 focus:border-champagne focus:outline-none"
                    required
                  />
                </div>

                {/* Attendance confirmation */}
                <fieldset>
                  <legend className="mb-4 block font-sans text-[10px] uppercase tracking-[0.32em] text-champagne/85">
                    Attendance Confirmation
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { v: "yes" as const, l: "Will Attend" },
                      { v: "no" as const, l: "With Warm Regrets" },
                    ].map((opt) => (
                      <button
                        key={opt.v}
                        type="button"
                        aria-pressed={attending === opt.v}
                        onClick={() => setAttending(opt.v)}
                        className={cn(
                          "border px-6 py-3.5 font-display text-xs uppercase tracking-[0.26em] transition duration-300",
                          attending === opt.v
                            ? "border-champagne bg-champagne text-navy-deep"
                            : "border-champagne/30 bg-transparent text-ivory-muted hover:border-champagne/70 hover:text-ivory"
                        )}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Number of guests */}
                {attending === "yes" && (
                  <div className="flex items-center justify-between border-b border-champagne/30 pb-4">
                    <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-champagne/85">
                      Number of Guests
                    </span>
                    <div className="flex items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        aria-label="Decrease guests"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 text-champagne transition hover:bg-champagne/15"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center font-display text-2xl text-ivory">
                        {guests}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(10, g + 1))}
                        aria-label="Increase guests"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 text-champagne transition hover:bg-champagne/15"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Optional note */}
                <div>
                  <label
                    htmlFor="cinema-rsvp-note"
                    className="block font-sans text-[10px] uppercase tracking-[0.32em] text-champagne/85"
                  >
                    A Blessing or Travel Note (Optional)
                  </label>
                  <input
                    id="cinema-rsvp-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Flight arrival, dietary note, or warm wish"
                    className="mt-2 w-full border-0 border-b border-champagne/35 bg-transparent pb-3 font-serif text-xl text-ivory placeholder:text-ivory-dim/55 focus:border-champagne focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-center font-sans text-xs text-champagne-bright">
                    {error}
                  </p>
                )}

                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    className="palace-glow-ring inline-flex items-center justify-center rounded-full bg-champagne px-12 py-4 font-display text-xs uppercase tracking-[0.3em] text-navy-deep transition duration-300 hover:bg-champagne-bright"
                  >
                    Confirm Attendance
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
