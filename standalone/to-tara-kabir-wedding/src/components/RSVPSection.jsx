import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function RSVPSection() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [attendance, setAttendance] = useState("Joyfully Accepts");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: name.trim(),
      guests,
      attendance,
      message: message.trim(),
    };

    if (weddingConfig.rsvp.endpointUrl) {
      setStatus("submitting");
      try {
        const res = await fetch(weddingConfig.rsvp.endpointUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Failed");
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    const text = `Royal RSVP for ${weddingConfig.couple.displayNames} (${weddingConfig.weddingDateDisplay}):\nName: ${payload.name}\nAttendance: ${payload.attendance}\nGuests: ${payload.guests}${
      payload.message ? `\nMessage: ${payload.message}` : ""
    }`;
    const waUrl = `https://wa.me/${weddingConfig.rsvp.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setStatus("sent");
  };

  return (
    <section
      id="rsvp"
      className="champagne-paper relative overflow-hidden py-24 text-royal-ink md:py-32"
    >
      <div className="mx-auto max-w-xl px-6">
        <div className="text-center">
          <p className="font-label text-[11px] uppercase tracking-[0.3em] text-royal-gold">
            Royal Guest Register
          </p>
          <h2
            className="mt-2 font-serif font-medium text-royal-ink"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
          >
            {weddingConfig.rsvp.heading}
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-royal-ink/75">
            {weddingConfig.rsvp.subtitle}
          </p>
        </div>

        <div className="mt-10 border border-royal-gold/55 bg-royal-pearl p-6 shadow-lg sm:p-8">
          {status === "sent" ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-royal-gold" />
              <h3 className="mt-3 font-serif text-2xl font-medium text-royal-ink">
                {weddingConfig.rsvp.endpointUrl
                  ? "Your RSVP Has Been Recorded"
                  : "WhatsApp RSVP Ready"}
              </h3>
              <p className="mt-2 font-sans text-sm text-royal-ink/75">
                {weddingConfig.rsvp.endpointUrl
                  ? "Thank you — we look forward to welcoming you in Udaipur."
                  : "Please press send in WhatsApp to deliver your confirmation to our family host."}
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-5 font-label text-xs uppercase tracking-[0.2em] text-royal-wine underline underline-offset-4"
              >
                Edit Entry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-wine">
                  Guest Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="min-h-[44px] w-full border border-royal-gold/45 bg-royal-ivory px-4 py-2.5 font-sans text-sm text-royal-ink focus:border-royal-wine focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-wine">
                    Attendance
                  </label>
                  <select
                    value={attendance}
                    onChange={(e) => setAttendance(e.target.value)}
                    className="min-h-[44px] w-full border border-royal-gold/45 bg-royal-ivory px-3 py-2.5 font-sans text-sm text-royal-ink focus:border-royal-wine focus:outline-none"
                  >
                    <option>Joyfully Accepts</option>
                    <option>Regretfully Declines</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-wine">
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="min-h-[44px] w-full border border-royal-gold/45 bg-royal-ivory px-3 py-2.5 font-sans text-sm text-royal-ink focus:border-royal-wine focus:outline-none"
                  >
                    {["1", "2", "3", "4", "5"].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-wine">
                  Message for the Couple
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Optional blessings or arrival notes..."
                  className="w-full border border-royal-gold/45 bg-royal-ivory px-4 py-2.5 font-sans text-sm text-royal-ink focus:border-royal-wine focus:outline-none"
                />
              </div>

              {status === "error" && (
                <p className="font-sans text-xs text-red-700">
                  Could not submit to the configured endpoint. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-royal-ink px-6 py-3 font-label text-xs font-semibold uppercase tracking-[0.22em] text-royal-pearl transition-colors hover:bg-royal-wine"
              >
                <Send className="h-4 w-4 text-royal-softgold" />
                <span>
                  {status === "submitting" ? "Sending..." : "Confirm Attendance"}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
