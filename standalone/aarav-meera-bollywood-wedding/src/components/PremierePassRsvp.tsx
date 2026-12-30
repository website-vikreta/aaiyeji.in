"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check, Minus, Plus, RotateCcw, Ticket } from "lucide-react";
import { premiereData } from "@/data/wedding";
import { cn } from "@/lib/utils";
import { CreditReveal } from "./CreditReveal";

interface PassRecord {
  name: string;
  attending: "yes" | "no";
  guests: number;
  note: string;
  webhookConfigured: boolean;
  serverMessage: string;
}

const KEY = "aaiyeji_27_premiere_pass_v1";

export function PremierePassRsvp() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [pass, setPass] = useState<PassRecord | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY);
      if (saved) setPass(JSON.parse(saved) as PassRecord);
    } catch {
      // ignore
    }
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError("Please enter your full name to print your Premiere Pass.");
      return;
    }
    setError("");
    setSubmitting(true);

    const rec: PassRecord = {
      name: name.trim(),
      attending,
      guests: attending === "yes" ? guests : 0,
      note: note.trim(),
      webhookConfigured: false,
      serverMessage: "Demo preview: Premiere Pass saved on this device only.",
    };
    try {
      window.localStorage.setItem(KEY, JSON.stringify(rec));
    } catch {
      // ignore
    }
    setPass(rec);
    setSubmitting(false);
  };

  const reset = () => {
    if (pass) {
      setName(pass.name);
      setAttending(pass.attending);
      setGuests(pass.guests || 2);
      setNote(pass.note);
    }
    setPass(null);
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden border-t border-gold/20 bg-cinema py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-condensed text-[11px] uppercase tracking-[0.42em] text-gold">
            Admit One · Exclusive Invitation
          </p>
          <CreditReveal>
            <h2 className="marquee-gold-text mt-3 font-serif text-4xl font-semibold sm:text-6xl">
              Your Premiere Pass
            </h2>
          </CreditReveal>
          <p className="mt-3 font-serif text-lg italic text-champagne/75">
            Confirm your seat for {premiereData.couple.groom} &amp; {premiereData.couple.bride} ·{" "}
            {premiereData.dates.weddingDate}
          </p>
        </div>

        {/* Perforated Admission Ticket Container */}
        <div className="ticket-notch-y relative mt-12 overflow-hidden border-2 border-gold/70 bg-ivory text-cinema shadow-[0_32px_90px_-20px_rgba(0,0,0,0.92)]">
          {/* Subtle vintage ticket paper texture */}
          <img
            src={premiereData.assets.tickets.ivoryTop}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          />

          <AnimatePresence mode="wait">
            {pass ? (
              <m.div
                key="stamped"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="relative z-10 grid grid-cols-1 items-center md:grid-cols-12"
              >
                <div className="p-8 text-center sm:p-12 md:col-span-8 md:border-r-2 md:border-dashed md:border-burgundy/40 md:text-left">
                  <p className="font-condensed text-[11px] uppercase tracking-[0.32em] text-velvet">
                    {premiereData.presentsLine}
                  </p>
                  <h3 className="mt-2 font-serif text-4xl font-semibold text-burgundy sm:text-5xl">
                    {premiereData.couple.groom} &amp; {premiereData.couple.bride}
                  </h3>
                  <p className="mt-1 font-condensed text-xs uppercase tracking-[0.26em] text-burgundy/80">
                    {premiereData.dates.weddingDate} · {premiereData.dates.city}
                  </p>

                  <div className="mt-6 space-y-1.5 border-y border-burgundy/25 py-4 font-sans text-sm text-cinema">
                    <p>
                      <strong>Guest:</strong> {pass.name}
                    </p>
                    <p>
                      <strong>Status:</strong>{" "}
                      {pass.attending === "yes"
                        ? `Attending (${pass.guests} ${pass.guests === 1 ? "Guest" : "Guests"})`
                        : "Sending Warm Regrets"}
                    </p>
                  </div>

                  <p className="mt-4 font-sans text-xs text-cinema/75">
                    {pass.serverMessage}
                  </p>

                  <button
                    type="button"
                    onClick={reset}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-burgundy/40 px-5 py-2 font-condensed text-[11px] uppercase tracking-[0.22em] text-burgundy transition hover:bg-burgundy hover:text-ivory"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Edit Pass</span>
                  </button>
                </div>

                {/* Perforated Ticket Stub with Animated Stamp */}
                <div className="flex flex-col items-center justify-center bg-burgundy/8 p-8 text-center md:col-span-4">
                  <m.div
                    initial={{ scale: 1.8, rotate: -20, opacity: 0 }}
                    animate={{ scale: 1, rotate: -7, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 230, damping: 16 }}
                    className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-velvet bg-ivory/85 text-velvet shadow-md"
                  >
                    <Check className="h-8 w-8 stroke-[2.5]" />
                    <span className="font-condensed text-xs font-semibold uppercase tracking-[0.24em]">
                      {pass.attending === "yes" ? "Admitted" : "Logged"}
                    </span>
                  </m.div>
                  <p className="mt-5 font-condensed text-[10px] uppercase tracking-[0.28em] text-burgundy/75">
                    Row A · Royal Box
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
                {/* Main Ticket Body */}
                <div className="space-y-6 p-7 sm:p-10 md:col-span-8 md:border-r-2 md:border-dashed md:border-burgundy/40">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-burgundy/25 pb-4">
                    <div>
                      <p className="font-condensed text-[10px] uppercase tracking-[0.3em] text-velvet">
                        {premiereData.studio}
                      </p>
                      <h3 className="font-serif text-3xl font-semibold text-burgundy">
                        {premiereData.couple.groom} &amp; {premiereData.couple.bride}
                      </h3>
                    </div>
                    <span className="rounded border border-burgundy/40 px-3 py-1 font-condensed text-[10px] uppercase tracking-[0.22em] text-burgundy">
                      {premiereData.dates.weddingDate}
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="pass-name"
                      className="block font-condensed text-[11px] uppercase tracking-[0.24em] text-burgundy"
                    >
                      Guest Name *
                    </label>
                    <input
                      id="pass-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-2 w-full border-0 border-b-2 border-burgundy/35 bg-transparent pb-2 font-serif text-2xl text-cinema placeholder:text-cinema/40 focus:border-velvet focus:outline-none"
                      required
                    />
                  </div>

                  <fieldset>
                    <legend className="mb-2.5 block font-condensed text-[11px] uppercase tracking-[0.24em] text-burgundy">
                      Attendance Confirmation
                    </legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        { v: "yes" as const, l: "Attending Premiere" },
                        { v: "no" as const, l: "Unable to Attend" },
                      ].map((o) => (
                        <button
                          key={o.v}
                          type="button"
                          aria-pressed={attending === o.v}
                          onClick={() => setAttending(o.v)}
                          className={cn(
                            "border px-4 py-2.5 font-condensed text-xs uppercase tracking-[0.22em] transition",
                            attending === o.v
                              ? "border-burgundy bg-burgundy text-ivory"
                              : "border-burgundy/35 bg-ivory/60 text-burgundy hover:border-burgundy"
                          )}
                        >
                          {o.l}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  {attending === "yes" && (
                    <div className="flex items-center justify-between border-b border-burgundy/25 pb-3">
                      <span className="font-condensed text-[11px] uppercase tracking-[0.24em] text-burgundy">
                        Number of Attendees
                      </span>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          aria-label="Decrease attendees"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-burgundy/50 text-burgundy hover:bg-burgundy hover:text-ivory"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-serif text-2xl font-semibold text-cinema">
                          {guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(10, g + 1))}
                          aria-label="Increase attendees"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-burgundy/50 text-burgundy hover:bg-burgundy hover:text-ivory"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="pass-note"
                      className="block font-condensed text-[11px] uppercase tracking-[0.24em] text-burgundy"
                    >
                      Dietary or Arrival Note (Optional)
                    </label>
                    <input
                      id="pass-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Allergies, flight info, or a wish"
                      className="mt-1.5 w-full border-0 border-b border-burgundy/30 bg-transparent pb-2 font-sans text-sm text-cinema placeholder:text-cinema/40 focus:border-velvet focus:outline-none"
                    />
                  </div>
                </div>

                {/* Perforated Stub Submit Panel */}
                <div className="flex flex-col items-center justify-between bg-burgundy text-ivory p-7 text-center md:col-span-4 sm:p-9">
                  <div className="flex flex-col items-center">
                    <Ticket className="h-7 w-7 text-gold" />
                    <p className="mt-3 font-condensed text-[10px] uppercase tracking-[0.32em] text-gold">
                      Admit One Party
                    </p>
                    <p className="mt-1 font-serif text-xl italic text-champagne">
                      {premiereData.dates.city}
                    </p>
                  </div>

                  <div className="my-6 w-full border-y border-gold/30 py-3 font-condensed text-[10px] uppercase tracking-[0.26em] text-champagne/85">
                    No. 0218 · 2027
                  </div>

                  <div className="w-full">
                    {error && (
                      <p role="alert" className="mb-3 font-sans text-xs text-champagne">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-full border border-gold bg-gold px-5 py-3 font-condensed text-xs font-semibold uppercase tracking-[0.26em] text-cinema transition hover:bg-champagne disabled:opacity-60"
                    >
                      {submitting ? "Stamping…" : "Stamp My Pass"}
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
