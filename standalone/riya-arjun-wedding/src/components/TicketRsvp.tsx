"use client";

import { useState, type FormEvent } from "react";
import { Armchair, CheckCircle2, Send } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";

const SEAT_OPTIONS = [1, 2, 3, 4, 5];

export function TicketRsvp() {
  const [name, setName] = useState("");
  const [seats, setSeats] = useState(2);
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim() || "A Well-Wisher";
    const attendanceText =
      attending === "yes"
        ? `Yes, reserving ${seats} seat${seats > 1 ? "s" : ""} for the celebration!`
        : "Sorry, won't be able to make it in person — sending lots of love!";
    const extraNote = message.trim() ? `\nNote: ${message.trim()}` : "";

    const text = `Namaste! RSVP for ${SITE_CONFIG.couple.displayNames}'s Wedding (${SITE_CONFIG.wedding.dateDisplay}):\nName: ${cleanName}\nStatus: ${attendanceText}${extraNote}`;
    const waUrl = `https://wa.me/${SITE_CONFIG.rsvp.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-cinema-black via-[#190913] to-cinema-black px-5 py-16"
      aria-label="RSVP Ticket Booking"
    >
      <div className="text-center">
        <p className="font-poppins text-xs uppercase tracking-[0.28em] text-cinema-gold">
          {SITE_CONFIG.rsvp.overline}
        </p>
        <h2
          className="mt-2 font-bebas tracking-wider text-cinema-cream"
          style={{ fontSize: "clamp(2.1rem, 8vw, 2.8rem)" }}
        >
          {SITE_CONFIG.rsvp.title}
        </h2>
        <p className="mx-auto mt-2 max-w-[340px] font-playfair text-base italic text-cinema-cream/80">
          {SITE_CONFIG.rsvp.subtitle}
        </p>
      </div>

      <div className="mt-8 rounded-2xl border-2 border-cinema-gold/70 bg-cinema-black/90 p-5 shadow-[0_14px_40px_rgba(155,17,30,0.3)]">
        {submitted ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-cinema-gold bg-cinema-crimson/40 text-cinema-gold shadow-[0_0_24px_rgba(255,200,61,0.45)]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="mt-4 font-bebas text-3xl tracking-wider text-cinema-gold">
              {SITE_CONFIG.rsvp.thankYouTitle}
            </h3>
            <p className="mt-2 max-w-[300px] font-poppins text-base text-cinema-cream/90">
              {SITE_CONFIG.rsvp.thankYouMessage}
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 min-h-[44px] rounded-full border border-cinema-gold/60 px-6 py-2 font-poppins text-sm font-medium text-cinema-gold"
            >
              Update Seat Booking
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="rsvp-name"
                className="mb-1.5 block font-poppins text-xs font-semibold uppercase tracking-wider text-cinema-gold"
              >
                Guest Name
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={SITE_CONFIG.rsvp.namePlaceholder}
                className="min-h-[48px] w-full rounded-xl border border-cinema-gold/40 bg-[#17111A] px-4 py-3 font-poppins text-base text-cinema-cream placeholder:text-cinema-cream/40 focus:border-cinema-gold focus:outline-none"
              />
            </div>

            {/* Attending yes/no */}
            <div>
              <span className="mb-1.5 block font-poppins text-xs font-semibold uppercase tracking-wider text-cinema-gold">
                Will You Join The Premiere?
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttending("yes")}
                  className={`min-h-[48px] rounded-xl border px-3 py-2.5 font-poppins text-sm font-semibold transition-all ${
                    attending === "yes"
                      ? "border-cinema-gold bg-cinema-crimson text-cinema-cream shadow-[0_0_16px_rgba(230,57,124,0.35)]"
                      : "border-cinema-gold/30 bg-[#17111A] text-cinema-cream/70"
                  }`}
                >
                  Yes, I’m In!
                </button>
                <button
                  type="button"
                  onClick={() => setAttending("no")}
                  className={`min-h-[48px] rounded-xl border px-3 py-2.5 font-poppins text-sm font-semibold transition-all ${
                    attending === "no"
                      ? "border-cinema-gold bg-cinema-crimson text-cinema-cream shadow-[0_0_16px_rgba(230,57,124,0.35)]"
                      : "border-cinema-gold/30 bg-[#17111A] text-cinema-cream/70"
                  }`}
                >
                  Sending Love
                </button>
              </div>
            </div>

            {/* Seat selector */}
            {attending === "yes" && (
              <div>
                <span className="mb-1.5 block font-poppins text-xs font-semibold uppercase tracking-wider text-cinema-gold">
                  Select Seats (Guests)
                </span>
                <div className="grid grid-cols-5 gap-2">
                  {SEAT_OPTIONS.map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setSeats(count)}
                      aria-label={`${count} seats`}
                      className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl border font-bebas text-lg transition-all ${
                        seats === count
                          ? "border-cinema-gold bg-cinema-gold text-cinema-black shadow-[0_0_14px_rgba(255,200,61,0.5)]"
                          : "border-cinema-gold/35 bg-[#17111A] text-cinema-cream/85"
                      }`}
                    >
                      <Armchair className="h-4 w-4" />
                      <span className="leading-none">{count}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message */}
            <div>
              <label
                htmlFor="rsvp-msg"
                className="mb-1.5 block font-poppins text-xs font-semibold uppercase tracking-wider text-cinema-gold"
              >
                Filmy Note (Optional)
              </label>
              <textarea
                id="rsvp-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={SITE_CONFIG.rsvp.messagePlaceholder}
                className="w-full rounded-xl border border-cinema-gold/40 bg-[#17111A] px-4 py-3 font-poppins text-base text-cinema-cream placeholder:text-cinema-cream/40 focus:border-cinema-gold focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border-2 border-cinema-gold bg-gradient-to-r from-cinema-crimson via-cinema-pink to-cinema-crimson px-6 py-3 font-bebas text-xl tracking-[0.14em] text-cinema-cream shadow-[0_6px_24px_rgba(230,57,124,0.4)] transition-transform active:scale-95"
            >
              <Send className="h-4 w-4" />
              <span>{SITE_CONFIG.rsvp.submitLabel}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
