import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Send } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { submitRsvp, type RsvpResult } from "@/lib/rsvp";
import {
  CornerFiligreeSvg,
  LotusDividerSvg,
  MandalaWatermarkSvg,
  StationerySealSvg,
} from "@/components/decorations/EditorialArt";

/**
 * Section 8 — RSVP.
 * Butter-yellow & warm-cream Indian stationery RSVP experience.
 */
export function RsvpSection() {
  const prefersReducedMotion = useReducedMotion();
  const [guestName, setGuestName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guestCount, setGuestCount] = useState(2);
  const [message, setMessage] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<RsvpResult["record"] | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (guestName.trim().length < 2) {
      setNameError("Please enter your name (at least 2 characters).");
      return;
    }

    setNameError(null);
    setSubmitting(true);
    try {
      const result = await submitRsvp({
        guestName: guestName.trim(),
        attending,
        guestCount: attending === "yes" ? guestCount : 0,
        message: message.trim(),
      });
      setConfirmed(result.record);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmed(null);
    setGuestName("");
    setAttending("yes");
    setGuestCount(2);
    setMessage("");
    setNameError(null);
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden border-t border-[#4E1E22]/20 bg-[#F5C85B] py-14 sm:py-18 text-[#4E1E22]"
    >
      <MandalaWatermarkSvg
        color="#4E1E22"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-[0.055]"
      />
      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <span
            className="inline-block rounded-full border border-[#4E1E22]/35 bg-[#F8E8CE] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {WEDDING_CONFIG.rsvp.eyebrow}
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-6xl font-semibold">
            {WEDDING_CONFIG.rsvp.title}
          </h2>
          <div className="mt-3 flex justify-center">
            <LotusDividerSvg color="#4E1E22" accentColor="#E96B4B" className="w-48 h-7" />
          </div>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#4E1E22]/85">
            {WEDDING_CONFIG.rsvp.subtitle}
          </p>
        </div>

        <div className="relative mt-12 border border-[#4E1E22]/35 bg-[#FFF7EA] p-6 sm:p-11 stationery-card">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-[#C8553D]/25"
          >
            <CornerFiligreeSvg className="absolute top-1 left-1 w-7 h-7 opacity-65" />
            <CornerFiligreeSvg className="absolute top-1 right-1 w-7 h-7 rotate-90 opacity-65" />
            <CornerFiligreeSvg className="absolute bottom-1 left-1 w-7 h-7 -rotate-90 opacity-65" />
            <CornerFiligreeSvg className="absolute bottom-1 right-1 w-7 h-7 rotate-180 opacity-65" />
          </div>

          <AnimatePresence mode="wait">
            {confirmed ? (
              <motion.div
                key="rsvp-confirmed"
                role="status"
                aria-live="polite"
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 py-4 text-center"
              >
                <div className="mx-auto flex justify-center">
                  <StationerySealSvg
                    className="w-24 h-24 rounded-full stationery-pill"
                    fillColor="#A9C6B5"
                  />
                </div>

                <h3 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold">
                  {confirmed.attending === "yes"
                    ? `See you in Jaipur, ${confirmed.guestName}!`
                    : `With warmth, ${confirmed.guestName}`}
                </h3>

                <p className="mx-auto mt-3 max-w-lg text-base text-[#754045]">
                  {confirmed.attending === "yes"
                    ? `Your RSVP for ${confirmed.guestCount} ${
                        confirmed.guestCount === 1 ? "guest" : "guests"
                      } is ready for our celebration notes.`
                    : "Thank you for letting us know—you will be missed at the courtyard."}
                </p>

                {confirmed.message && (
                  <blockquote className="mx-auto mt-5 max-w-md border border-[#4E1E22]/30 bg-[#F5C85B]/40 px-5 py-3 font-serif text-xl italic">
                    &ldquo;{confirmed.message}&rdquo;
                  </blockquote>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 rounded-full border border-[#4E1E22]/45 bg-[#F4A7A9] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#4E1E22] stationery-pill"
                >
                  Edit Response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                onSubmit={handleSubmit}
                noValidate
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative z-10 space-y-6"
              >
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    Guest Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (nameError) setNameError(null);
                    }}
                    placeholder="e.g., Rohan & Ananya Kapoor"
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? "rsvp-name-err" : undefined}
                    className="mt-2 w-full border border-[#4E1E22]/35 bg-[#F8E8CE]/45 px-4 py-3 text-base text-[#4E1E22] placeholder:text-[#754045]/55 focus:outline-none focus:ring-2 focus:ring-[#E96B4B]"
                  />
                  {nameError && (
                    <p id="rsvp-name-err" className="mt-1.5 text-xs font-bold text-[#E96B4B]">
                      {nameError}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                  <fieldset className="sm:col-span-7">
                    <legend className="text-xs font-bold uppercase tracking-[0.18em]">
                      Will You Attend?
                    </legend>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      <label
                        className={`flex cursor-pointer items-center justify-center gap-2 border border-[#4E1E22]/35 px-4 py-3 text-sm font-bold transition-colors ${
                          attending === "yes"
                            ? "bg-[#A9C6B5] text-[#263B30]"
                            : "bg-[#F8E8CE]/45 text-[#754045] hover:bg-[#F5C85B]/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="attending"
                          value="yes"
                          checked={attending === "yes"}
                          onChange={() => setAttending("yes")}
                          className="sr-only"
                        />
                        {attending === "yes" && <Check className="h-4 w-4" aria-hidden="true" />}
                        <span>Yes, Joyfully</span>
                      </label>

                      <label
                        className={`flex cursor-pointer items-center justify-center gap-2 border border-[#4E1E22]/35 px-4 py-3 text-sm font-bold transition-colors ${
                          attending === "no"
                            ? "bg-[#F4A7A9] text-[#4E1E22]"
                            : "bg-[#F8E8CE]/45 text-[#754045] hover:bg-[#F5C85B]/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="attending"
                          value="no"
                          checked={attending === "no"}
                          onChange={() => setAttending("no")}
                          className="sr-only"
                        />
                        {attending === "no" && <Check className="h-4 w-4" aria-hidden="true" />}
                        <span>No, Sadly</span>
                      </label>
                    </div>
                  </fieldset>

                  {attending === "yes" && (
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="rsvp-guests"
                        className="block text-xs font-bold uppercase tracking-[0.18em]"
                      >
                        Number of Guests
                      </label>
                      <select
                        id="rsvp-guests"
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="mt-2 w-full border border-[#4E1E22]/35 bg-[#F8E8CE]/45 px-4 py-3 text-base font-semibold text-[#4E1E22] focus:outline-none focus:ring-2 focus:ring-[#E96B4B]"
                      >
                        {Array.from(
                          { length: WEDDING_CONFIG.rsvp.maxGuests },
                          (_, i) => i + 1
                        ).map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rsvp-msg"
                    className="block text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    Message for the Couple{" "}
                    <span className="font-normal text-[#754045]">(Optional)</span>
                  </label>
                  <textarea
                    id="rsvp-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share arrival notes, dietary preferences, or a celebratory line..."
                    className="mt-2 w-full border border-[#4E1E22]/35 bg-[#F8E8CE]/45 px-4 py-3 text-base text-[#4E1E22] placeholder:text-[#754045]/55 focus:outline-none focus:ring-2 focus:ring-[#E96B4B]"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#4E1E22]/50 bg-[#E96B4B] px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#F8E8CE] stationery-pill transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? "Sending..." : "Confirm RSVP"}</span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
