"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check, Minus, Plus, RotateCcw, Stamp } from "lucide-react";
import { journalData } from "@/data/wedding";
import { cn } from "@/lib/utils";
import { EditorialReveal } from "./EditorialReveal";

interface PostcardData {
  name: string;
  attending: "yes" | "no";
  guests: number;
  note: string;
}

const KEY = "aaiyeji_26_postcard_v1";

export function PostcardRsvp() {
  const [unfolded, setUnfolded] = useState(false);
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<PostcardData | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        setSubmitted(JSON.parse(raw) as PostcardData);
        setUnfolded(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please sign your name before stamping the postcard.");
      return;
    }
    setError("");
    const rec: PostcardData = {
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
    setSubmitted(rec);
  };

  const reset = () => {
    if (submitted) {
      setName(submitted.name);
      setAttending(submitted.attending);
      setGuests(submitted.guests || 2);
      setNote(submitted.note);
    }
    setSubmitted(null);
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden border-b-2 border-ink/15 py-24 sm:py-32"
    >
      {/* Handmade rose-paper background */}
      <img
        src={journalData.assets.papers.rose}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.28em] text-cobalt">
            Return Postcard · p. 23
          </p>
          <EditorialReveal>
            <h2 className="mt-2 font-serif text-5xl font-semibold text-ink sm:text-6xl">
              Send Your <span className="font-light italic text-terracotta">RSVP</span>
            </h2>
          </EditorialReveal>
          <p className="mt-2 font-script text-2xl text-forest">
            unfold, sign &amp; drop in the post by 15 October 2027
          </p>
        </div>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!unfolded ? (
              /* Folded Illustrated Postcard Front */
              <m.button
                key="front"
                type="button"
                onClick={() => setUnfolded(true)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, rotateX: 25 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group relative block w-full overflow-hidden border-2 border-ink bg-cream p-3 text-left shadow-[12px_12px_0px_#304FAD] transition hover:-translate-y-1 hover:shadow-[14px_14px_0px_#BD6048] sm:p-4"
              >
                <div className="postcard-stripe h-3 w-full" aria-hidden="true" />
                <div className="relative grid grid-cols-1 items-center gap-6 overflow-hidden p-6 sm:grid-cols-12 sm:p-10">
                  <img
                    src={journalData.assets.papers.petal}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
                  />
                  <div className="relative z-10 sm:col-span-7">
                    <span className="font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-cobalt">
                      By Air Mail · Par Avion
                    </span>
                    <p className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-5xl">
                      To: {journalData.couple.bride} &amp; {journalData.couple.groom}
                    </p>
                    <p className="mt-2 font-script text-2xl text-terracotta sm:text-3xl">
                      {journalData.details.venueName}, Udaipur
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-butter px-5 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-ink transition group-hover:bg-cobalt group-hover:text-cream">
                      <Stamp className="h-3.5 w-3.5" />
                      <span>Tap to Unfold Postcard</span>
                    </span>
                  </div>
                  <div className="relative z-10 flex justify-center sm:col-span-5 sm:justify-end">
                    <div className="relative border-2 border-dashed border-ink/40 bg-cream p-3 rotate-2 transition-transform group-hover:rotate-0">
                      <img
                        src={journalData.assets.cutouts.lotus}
                        alt=""
                        aria-hidden="true"
                        className="w-24 sm:w-28"
                      />
                      <span className="mt-1 block text-center font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-terracotta">
                        Postage Paid
                      </span>
                    </div>
                  </div>
                </div>
                <div className="postcard-stripe h-3 w-full" aria-hidden="true" />
              </m.button>
            ) : submitted ? (
              /* Illustrated Stamped Confirmation Postcard */
              <m.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="relative overflow-hidden border-2 border-ink bg-cream p-3 shadow-[12px_12px_0px_#455A43] sm:p-4"
              >
                <div className="postcard-stripe h-3 w-full" aria-hidden="true" />
                <div className="relative flex flex-col items-center px-6 py-14 text-center sm:px-12">
                  <img
                    src={journalData.assets.papers.petal}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
                  />
                  {/* Postmark Stamp */}
                  <m.div
                    initial={{ scale: 1.6, rotate: -22, opacity: 0 }}
                    animate={{ scale: 1, rotate: -8, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 210, damping: 16 }}
                    className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-terracotta bg-cream text-terracotta shadow-sticker"
                  >
                    <Check className="h-7 w-7 stroke-[2.5]" />
                    <span className="font-sans text-[9px] font-bold uppercase tracking-[0.2em]">
                      Mailed
                    </span>
                  </m.div>

                  <h3 className="relative z-10 mt-6 font-serif text-4xl font-semibold text-ink sm:text-5xl">
                    Got it, {submitted.name.split(" ")[0]}!
                  </h3>
                  <p className="relative z-10 mt-3 max-w-md font-sans text-sm leading-relaxed text-ink-muted sm:text-base">
                    {submitted.attending === "yes"
                      ? `We’ve reserved ${submitted.guests} ${submitted.guests === 1 ? "seat" : "seats"} at ${journalData.details.venueName}. Pack your brightest colours!`
                      : "Thank you for sending your wishes across the miles. We’ll raise a cup of chai to you."}
                  </p>

                  <button
                    type="button"
                    onClick={reset}
                    className="relative z-10 mt-8 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-5 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink hover:bg-butter"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Edit Postcard</span>
                  </button>
                </div>
                <div className="postcard-stripe h-3 w-full" aria-hidden="true" />
              </m.div>
            ) : (
              /* Unfolded Writable Postcard Form */
              <m.form
                key="writable"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, rotateX: -20, y: 12 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden border-2 border-ink bg-cream p-3 shadow-[12px_12px_0px_#304FAD] sm:p-4"
                noValidate
              >
                <div className="postcard-stripe h-3 w-full" aria-hidden="true" />
                <div className="relative grid grid-cols-1 gap-8 p-6 sm:p-10 md:grid-cols-12">
                  <img
                    src={journalData.assets.papers.petal}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
                  />

                  {/* Left Writable Side */}
                  <div className="relative z-10 space-y-6 md:col-span-7 md:border-r-2 md:border-ink/20 md:pr-8">
                    <div>
                      <label
                        htmlFor="pc-name"
                        className="block font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cobalt"
                      >
                        From (Full Name) *
                      </label>
                      <input
                        id="pc-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Arjun & Neha Verma"
                        className="mt-1.5 w-full border-0 border-b-2 border-ink/35 bg-transparent pb-2 font-script text-3xl text-ink placeholder:text-ink/35 focus:border-terracotta focus:outline-none"
                        required
                      />
                    </div>

                    <fieldset>
                      <legend className="mb-2.5 block font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cobalt">
                        Will You Join Us?
                      </legend>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {[
                          { v: "yes" as const, l: "Count us in!" },
                          { v: "no" as const, l: "Sending wishes" },
                        ].map((o) => (
                          <button
                            key={o.v}
                            type="button"
                            aria-pressed={attending === o.v}
                            onClick={() => setAttending(o.v)}
                            className={cn(
                              "rounded-full border-2 border-ink px-4 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.16em] transition",
                              attending === o.v
                                ? "bg-cobalt text-cream shadow-[3px_3px_0px_#231E1A]"
                                : "bg-cream text-ink hover:bg-butter/70"
                            )}
                          >
                            {o.l}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    {attending === "yes" && (
                      <div className="flex items-center justify-between border-b border-ink/25 pb-3">
                        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cobalt">
                          Number of Guests
                        </span>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            aria-label="Decrease guests"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink hover:bg-butter"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center font-serif text-2xl font-semibold text-ink">
                            {guests}
                          </span>
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(10, g + 1))}
                            aria-label="Increase guests"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink hover:bg-butter"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="pc-note"
                        className="block font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cobalt"
                      >
                        Marginalia / Song Request
                      </label>
                      <input
                        id="pc-note"
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Write a quick note..."
                        className="mt-1.5 w-full border-0 border-b border-ink/30 bg-transparent pb-2 font-script text-2xl text-ink placeholder:text-ink/35 focus:border-terracotta focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Right Postage Address Side */}
                  <div className="relative z-10 flex flex-col justify-between md:col-span-5">
                    <div className="flex items-start justify-end">
                      <div className="border-2 border-dashed border-ink/45 bg-cream p-2 text-center rotate-2">
                        <img
                          src={journalData.assets.cutouts.sun}
                          alt=""
                          aria-hidden="true"
                          className="w-16"
                        />
                        <span className="block font-sans text-[8px] font-bold uppercase tracking-[0.18em] text-terracotta">
                          Udaipur · 2027
                        </span>
                      </div>
                    </div>

                    <div className="my-6 space-y-2.5 font-script text-2xl text-ink/85">
                      <p className="border-b border-ink/25 pb-1">Tara &amp; Ishaan</p>
                      <p className="border-b border-ink/25 pb-1">{journalData.details.venueName}</p>
                      <p className="border-b border-ink/25 pb-1">{journalData.dates.city}</p>
                    </div>

                    {error && (
                      <p role="alert" className="mb-3 font-sans text-xs font-bold text-terracotta-deep">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-terracotta px-6 py-3.5 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-cream shadow-[4px_4px_0px_#231E1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-cobalt"
                    >
                      <Stamp className="h-4 w-4" />
                      <span>Stamp &amp; Send RSVP</span>
                    </button>
                  </div>
                </div>
                <div className="postcard-stripe h-3 w-full" aria-hidden="true" />
              </m.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
