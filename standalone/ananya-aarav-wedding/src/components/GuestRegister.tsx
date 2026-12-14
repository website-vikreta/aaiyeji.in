"use client";

import { FormEvent, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Feather, Loader2 } from "lucide-react";
import { EXHIBITION_CONFIG, GuestRegisterEntry } from "@/config/exhibitionConfig";
import { BrassPlaque, ClassicalDivider } from "./MuseumOrnaments";

export function GuestRegister() {
  const { guestRegister, couple } = EXHIBITION_CONFIG;

  const [entries, setEntries] = useState<GuestRegisterEntry[]>(
    guestRegister.initialEntries
  );
  const [guestName, setGuestName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guestCount, setGuestCount] = useState(2);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedEntry, setConfirmedEntry] = useState<GuestRegisterEntry | null>(
    null
  );

  useEffect(() => {
    let active = true;
    fetch("/api/rsvp")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.entries)) {
          setEntries(data.entries);
        }
      })
      .catch(() => {
        // Keep initial ledger entries silently if network offline
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = guestName.trim();
    if (!trimmedName) {
      setErrorMsg("Kindly inscribe your name before signing the register.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: trimmedName,
          guestCount: attending === "yes" ? guestCount : 0,
          attending,
          message: message.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(
          data?.error || "Unable to record your entry. Please try again."
        );
        return;
      }

      if (data?.entry) {
        setConfirmedEntry(data.entry);
      }
      if (Array.isArray(data?.entries)) {
        setEntries(data.entries);
      }
      setGuestName("");
      setMessage("");
      setGuestCount(2);
      setAttending("yes");
    } catch {
      setErrorMsg("Connection interrupted. Please try submitting again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="guest-register"
      className="parchment-surface relative overflow-hidden border-t border-[#704C3B]/25 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-body text-[11px] font-semibold tracking-[0.28em] text-[#704C3B] uppercase">
            {guestRegister.wingLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-[0.12em] text-[#24221F] uppercase sm:text-5xl">
            {guestRegister.heading}
          </h2>
          <ClassicalDivider />
          <p className="font-editorial text-xl leading-relaxed italic text-[#26372F]">
            {guestRegister.subtitle}
          </p>
        </motion.div>

        {/* Bound Museum Guest Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="mt-14 grid grid-cols-1 overflow-hidden border border-[#704C3B]/35 bg-[#E9DFC9]/65 shadow-[0_28px_70px_-24px_rgba(36,34,31,0.3)] lg:grid-cols-12"
        >
          {/* Left Page: RSVP Form or Confirmation Pass */}
          <div className="relative border-b border-[#704C3B]/25 bg-[#F5F0E6] p-7 sm:p-11 lg:col-span-7 lg:border-r lg:border-b-0">
            <div className="flex items-center justify-between border-b border-[#704C3B]/20 pb-4">
              <div className="flex items-center gap-2.5">
                <Feather className="h-4 w-4 text-[#704C3B]" />
                <span className="font-display text-xs tracking-[0.22em] text-[#24221F] uppercase">
                  Sign the Exhibition Register
                </span>
              </div>
              <span className="font-body text-[10px] tracking-[0.2em] text-[#704C3B] uppercase">
                FOLIO · {couple.weddingDateDisplay}
              </span>
            </div>

            {confirmedEntry ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 border border-[#B49A70] bg-[#E9DFC9]/55 p-7 text-center sm:p-9"
              >
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#26372F]" />
                <p className="mt-4 font-body text-[10px] font-semibold tracking-[0.28em] text-[#704C3B] uppercase">
                  INSCRIPTION RECORDED · PASS #{confirmedEntry.id.slice(-5)}
                </p>
                <h3 className="mt-2 font-display text-2xl tracking-[0.08em] text-[#24221F] uppercase">
                  Thank You, {confirmedEntry.guestName}
                </h3>
                <p className="mt-3 font-editorial text-xl italic text-[#26372F]">
                  {confirmedEntry.attending === "yes"
                    ? `Your reserved admission for ${confirmedEntry.guestCount} ${
                        confirmedEntry.guestCount === 1 ? "guest" : "guests"
                      } has been inscribed in our royal ledger.`
                    : "Your warm regards have been recorded in our guest register. You will be deeply missed."}
                </p>

                {confirmedEntry.message ? (
                  <blockquote className="mx-auto mt-5 max-w-md border-y border-[#704C3B]/20 py-3 font-editorial text-lg italic text-[#704C3B]">
                    &ldquo;{confirmedEntry.message}&rdquo;
                  </blockquote>
                ) : null}

                <div className="mt-6 flex justify-center">
                  <BrassPlaque
                    title="PRIVATE VIEWING CONFIRMED"
                    subtitle={couple.displayNames}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmedEntry(null)}
                  className="mt-7 inline-block border-b border-[#704C3B] pb-0.5 font-display text-[10px] tracking-[0.22em] text-[#24221F] uppercase hover:text-[#704C3B]"
                >
                  Inscribe Another Guest Entry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-6" noValidate>
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block font-body text-[11px] font-semibold tracking-[0.22em] text-[#704C3B] uppercase"
                  >
                    Guest Name / Family Title *
                  </label>
                  <input
                    id="guest-name"
                    name="guestName"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g., Lady & Lord Kapoor or Dr. Arjun Mehta"
                    className="mt-2 w-full border-b border-[#704C3B]/40 bg-transparent px-1 py-2.5 font-editorial text-xl text-[#24221F] placeholder:text-[#24221F]/35 focus:border-[#26372F] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <span className="block font-body text-[11px] font-semibold tracking-[0.22em] text-[#704C3B] uppercase">
                      Attendance Confirmation *
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAttending("yes")}
                        aria-pressed={attending === "yes"}
                        className={`border px-3 py-2.5 font-display text-[10px] tracking-[0.16em] uppercase transition-all ${
                          attending === "yes"
                            ? "border-[#26372F] bg-[#26372F] text-[#F5F0E6]"
                            : "border-[#704C3B]/35 bg-[#E9DFC9]/50 text-[#24221F] hover:border-[#B49A70]"
                        }`}
                      >
                        Joyfully Attending
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttending("no")}
                        aria-pressed={attending === "no"}
                        className={`border px-3 py-2.5 font-display text-[10px] tracking-[0.16em] uppercase transition-all ${
                          attending === "no"
                            ? "border-[#704C3B] bg-[#704C3B] text-[#F5F0E6]"
                            : "border-[#704C3B]/35 bg-[#E9DFC9]/50 text-[#24221F] hover:border-[#B49A70]"
                        }`}
                      >
                        Unable to Attend
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="guest-count"
                      className="block font-body text-[11px] font-semibold tracking-[0.22em] text-[#704C3B] uppercase"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="guest-count"
                      name="guestCount"
                      disabled={attending === "no"}
                      value={attending === "no" ? 0 : guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="mt-2.5 w-full border border-[#704C3B]/35 bg-[#E9DFC9]/55 px-3 py-2.5 font-editorial text-lg text-[#24221F] focus:border-[#26372F] focus:outline-none disabled:opacity-45"
                    >
                      {attending === "no" ? (
                        <option value={0}>0 Guests (Sending Regards)</option>
                      ) : (
                        Array.from(
                          { length: guestRegister.maxGuests },
                          (_, i) => i + 1
                        ).map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Distinguished Guest" : "Distinguished Guests"}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="guest-message"
                    className="block font-body text-[11px] font-semibold tracking-[0.22em] text-[#704C3B] uppercase"
                  >
                    Note for the Couple (Optional)
                  </label>
                  <textarea
                    id="guest-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a blessing, memory, or dietary preference..."
                    className="mt-2 w-full resize-none border border-[#704C3B]/30 bg-[#E9DFC9]/35 p-3 font-editorial text-lg text-[#24221F] placeholder:text-[#24221F]/35 focus:border-[#26372F] focus:outline-none"
                  />
                </div>

                {errorMsg ? (
                  <p
                    role="alert"
                    className="border-l-2 border-[#704C3B] bg-[#704C3B]/10 px-3 py-2 font-body text-xs text-[#704C3B]"
                  >
                    {errorMsg}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-[2px] border border-[#26372F] bg-[#26372F] px-6 py-4 font-display text-xs tracking-[0.24em] text-[#F5F0E6] uppercase shadow-md transition-all hover:bg-[#24221F] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#B49A70]" />
                      <span>Inscribing Register...</span>
                    </>
                  ) : (
                    <span>Inscribe in the Guest Register</span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Page: Recent Ledger Signatures */}
          <div className="flex flex-col justify-between bg-[#26372F] p-7 text-[#E9DFC9] sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#B49A70]/25 pb-4">
                <span className="font-display text-xs tracking-[0.22em] text-[#B49A70] uppercase">
                  Recent Signatures
                </span>
                <span className="font-body text-[10px] tracking-[0.2em] text-[#E9DFC9]/70 uppercase">
                  {entries.length} Recorded
                </span>
              </div>

              <ul className="mt-6 max-h-[380px] space-y-5 overflow-y-auto pr-1">
                {entries.map((entry) => (
                  <li
                    key={entry.id}
                    className="border-b border-[#B49A70]/15 pb-4 last:border-b-0"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-editorial text-xl font-medium text-[#F5F0E6]">
                        {entry.guestName}
                      </span>
                      <span className="shrink-0 font-body text-[10px] tracking-[0.18em] text-[#B49A70] uppercase">
                        {entry.attending === "yes"
                          ? `${entry.guestCount} ${
                              entry.guestCount === 1 ? "Guest" : "Guests"
                            }`
                          : "Warm Regards"}
                      </span>
                    </div>
                    {entry.message ? (
                      <p className="mt-1.5 font-editorial text-base leading-relaxed italic text-[#E9DFC9]/80">
                        &ldquo;{entry.message}&rdquo;
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#B49A70]/25 pt-4 font-body text-[10px] tracking-[0.2em] text-[#E9DFC3]/65 uppercase">
              Kindly RSVP by {couple.rsvpDeadline}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
