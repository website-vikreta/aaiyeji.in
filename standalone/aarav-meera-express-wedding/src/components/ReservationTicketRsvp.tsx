"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check, Minus, Plus, RotateCcw, Stamp } from "lucide-react";
import { railwayData } from "@/data/railway";
import { cn } from "@/lib/utils";

interface ReservationRecord {
  name: string;
  attending: "yes" | "no";
  guests: number;
  note: string;
  serverMessage: string;
}

const KEY = "aaiyeji_28_reservation_v1";

export function ReservationTicketRsvp() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setSaved(JSON.parse(raw) as ReservationRecord);
    } catch {
      // ignore
    }
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError("Please enter the passenger's full name.");
      return;
    }
    setError("");
    setSubmitting(true);

    const rec: ReservationRecord = {
      name: name.trim(),
      attending,
      guests: attending === "yes" ? guests : 0,
      note: note.trim(),
      serverMessage: "Demo preview: reservation saved locally on this device only.",
    };
    try {
      window.localStorage.setItem(KEY, JSON.stringify(rec));
    } catch {
      // ignore
    }
    setSaved(rec);
    setSubmitting(false);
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
      className="relative overflow-hidden border-t border-brass/35 bg-rail-forest py-24 text-cream sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-sign text-xs font-semibold uppercase tracking-[0.36em] text-brass-bright">
            Reservation Office · Coach A1
          </p>
          <h2 className="mt-2 font-serif text-4xl font-bold text-cream sm:text-5xl">
            Reserve Your Seat
          </h2>
          <p className="mt-2 font-serif text-base italic text-aged">
            Complete your vintage railway ticket for {railwayData.dates.weddingDate}
          </p>
        </div>

        {/* Authentic Vintage Railway Ticket Frame */}
        <div className="relative mt-12 overflow-hidden rounded-2xl border-2 border-brass bg-cream text-rail-forest shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)]">
          <img
            src={railwayData.assets.postcardBg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
          />

          <AnimatePresence mode="wait">
            {saved ? (
              <m.div
                key="confirmed"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="relative z-10 grid grid-cols-1 items-center md:grid-cols-12"
              >
                <div className="p-8 sm:p-12 md:col-span-8 md:border-r-2 md:border-dashed md:border-rail/35">
                  <span className="font-sign text-[11px] font-bold uppercase tracking-[0.28em] text-rust">
                    {railwayData.trainNumber} · {railwayData.trainName}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-bold text-rail-forest sm:text-4xl">
                    Passenger: {saved.name}
                  </h3>
                  <div className="mt-5 grid grid-cols-2 gap-4 border-y border-rail/25 py-4 font-sign text-xs uppercase tracking-[0.16em]">
                    <div>
                      <span className="block text-[10px] text-rust">Destination</span>
                      <span className="text-base text-rail-forest">{railwayData.dates.destinationShort}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-rust">Date</span>
                      <span className="text-base text-rail-forest">{railwayData.dates.weddingDate}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-rust">Status</span>
                      <span className="text-base text-rail-forest">
                        {saved.attending === "yes" ? "Boarding" : "Regrets"}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-rust">Seats</span>
                      <span className="text-base text-rail-forest">{saved.guests}</span>
                    </div>
                  </div>
                  <p className="mt-4 font-sans text-xs text-rail/80">{saved.serverMessage}</p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-rail/40 px-5 py-2 font-sign text-xs uppercase tracking-[0.2em] text-rail transition hover:bg-rail hover:text-cream"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Amend Ticket</span>
                  </button>
                </div>

                {/* Animated Ink Stamp Stub */}
                <div className="flex flex-col items-center justify-center bg-rail/8 p-8 text-center md:col-span-4">
                  <m.div
                    initial={{ scale: 1.7, rotate: -22, opacity: 0 }}
                    animate={{ scale: 1, rotate: -8, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 16 }}
                    className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-rust bg-cream/90 text-rust shadow-md"
                  >
                    <Check className="h-8 w-8 stroke-[2.5]" />
                    <span className="font-sign text-xs font-bold uppercase tracking-[0.22em]">
                      {saved.attending === "yes" ? "Reserved" : "Noted"}
                    </span>
                  </m.div>
                  <p className="mt-4 font-sign text-[10px] uppercase tracking-[0.26em] text-rail/75">
                    Platform 01 · First Class
                  </p>
                </div>
              </m.div>
            ) : (
              <m.form
                key="form"
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative z-10 grid grid-cols-1 md:grid-cols-12"
                noValidate
              >
                <div className="space-y-6 p-7 sm:p-10 md:col-span-8 md:border-r-2 md:border-dashed md:border-rail/35">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rail/25 pb-4">
                    <div>
                      <span className="font-sign text-[10px] font-bold uppercase tracking-[0.28em] text-rust">
                        Indian Heritage Railways · {railwayData.trainNumber}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-rail-forest sm:text-3xl">
                        {railwayData.trainName}
                      </h3>
                    </div>
                    <span className="rounded border border-rail/40 bg-aged/40 px-3 py-1 font-sign text-[10px] font-bold uppercase tracking-[0.2em] text-rail-forest">
                      18 FEB 2027 · JAIPUR
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="rail-name"
                      className="block font-sign text-xs font-bold uppercase tracking-[0.22em] text-rail"
                    >
                      Passenger Name *
                    </label>
                    <input
                      id="rail-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-1.5 w-full border-0 border-b-2 border-rail/35 bg-transparent pb-2 font-serif text-xl text-rail-forest placeholder:text-rail/40 focus:border-rust focus:outline-none"
                      required
                    />
                  </div>

                  <fieldset>
                    <legend className="mb-2.5 block font-sign text-xs font-bold uppercase tracking-[0.22em] text-rail">
                      Attendance Confirmation
                    </legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        { v: "yes" as const, l: "All Aboard (Attending)" },
                        { v: "no" as const, l: "Unable to Board" },
                      ].map((o) => (
                        <button
                          key={o.v}
                          type="button"
                          aria-pressed={attending === o.v}
                          onClick={() => setAttending(o.v)}
                          className={cn(
                            "rounded border-2 px-4 py-2.5 font-sign text-xs font-semibold uppercase tracking-[0.18em] transition",
                            attending === o.v
                              ? "border-rail bg-rail text-cream"
                              : "border-rail/30 bg-cream/70 text-rail hover:border-rail"
                          )}
                        >
                          {o.l}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  {attending === "yes" && (
                    <div className="flex items-center justify-between border-b border-rail/25 pb-3">
                      <span className="font-sign text-xs font-bold uppercase tracking-[0.22em] text-rail">
                        Number of Guests
                      </span>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          aria-label="Decrease guests"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rail/50 text-rail hover:bg-rail hover:text-cream"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-serif text-2xl font-bold text-rail-forest">
                          {guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(10, g + 1))}
                          aria-label="Increase guests"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rail/50 text-rail hover:bg-rail hover:text-cream"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="rail-note"
                      className="block font-sign text-xs font-bold uppercase tracking-[0.22em] text-rail"
                    >
                      Journey Note / Arrival Time (Optional)
                    </label>
                    <input
                      id="rail-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Dietary preference or flight/train details"
                      className="mt-1.5 w-full border-0 border-b border-rail/30 bg-transparent pb-2 font-sans text-sm text-rail-forest placeholder:text-rail/40 focus:border-rust focus:outline-none"
                    />
                  </div>
                </div>

                {/* Right Counterfoil Stub */}
                <div className="flex flex-col items-center justify-between bg-rail p-7 text-center text-cream md:col-span-4">
                  <div className="flex flex-col items-center">
                    <Stamp className="h-8 w-8 text-brass-bright" />
                    <p className="mt-3 font-sign text-[10px] uppercase tracking-[0.3em] text-brass-bright">
                      Official Stub
                    </p>
                    <p className="mt-1 font-serif text-lg italic text-cream">
                      First Class · AC1
                    </p>
                  </div>

                  <div className="my-6 w-full border-y border-brass/35 py-3 font-sign text-[10px] uppercase tracking-[0.24em] text-aged">
                    PNR · AM2027JP
                  </div>

                  <div className="w-full">
                    {error && (
                      <p role="alert" className="mb-3 font-sans text-xs text-aged">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-full border-2 border-brass bg-rust px-5 py-3 font-sign text-xs font-semibold uppercase tracking-[0.24em] text-cream transition hover:bg-brass hover:text-rail-forest disabled:opacity-60"
                    >
                      {submitting ? "Stamping…" : "Stamp Reservation"}
                    </button>
                  </div>
                </div>
              </m.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
