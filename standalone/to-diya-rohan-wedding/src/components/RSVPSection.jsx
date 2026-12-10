import { useState } from "react";
import { CheckCircle2, MapPin, Send } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function RSVPSection() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [attending, setAttending] = useState("Joyfully Accepts");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;

    if (weddingConfig.rsvp.endpointUrl) {
      setStatus("submitting");
      try {
        const res = await fetch(weddingConfig.rsvp.endpointUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: cleanName,
            guests,
            attending,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error("Failed");
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    const text = `Garden Wedding RSVP for ${weddingConfig.couple.displayNames} (${weddingConfig.weddingDateDisplay}):\nName: ${cleanName}\nResponse: ${attending}\nGuests: ${guests}${
      message.trim() ? `\nNote: ${message.trim()}` : ""
    }`;
    const url = `https://wa.me/${weddingConfig.rsvp.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("sent");
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-garden-lavender/35 py-24 text-garden-charcoal md:py-32"
    >
      <div className="mx-auto max-w-xl px-6">
        <div className="text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-garden-olive">
            {weddingConfig.rsvp.overline}
          </p>
          <h2
            className="mt-2 font-headline font-normal text-garden-charcoal"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
          >
            {weddingConfig.rsvp.heading}
          </h2>
          <p className="mt-2 font-sans text-sm text-garden-charcoal/75">
            {weddingConfig.rsvp.subtitle}
          </p>
        </div>

        <div className="mt-10 rounded-t-[140px] rounded-b-2xl border border-garden-dusty/55 bg-garden-ivory px-7 pb-9 pt-12 shadow-lg sm:px-10">
          {status === "sent" ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-garden-olive" />
              <h3 className="mt-3 font-serif text-2xl text-garden-charcoal">
                {weddingConfig.rsvp.endpointUrl
                  ? "RSVP Recorded"
                  : "WhatsApp Reply Opened"}
              </h3>
              <p className="mt-2 font-sans text-sm text-garden-charcoal/75">
                {weddingConfig.rsvp.endpointUrl
                  ? "Thank you — we look forward to celebrating together."
                  : "Please press send in WhatsApp to confirm with our host."}
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-5 font-sans text-xs uppercase tracking-[0.2em] text-garden-olive underline underline-offset-4"
              >
                Update Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block font-sans text-xs font-medium uppercase tracking-wider text-garden-olive">
                  Guest Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="min-h-[44px] w-full rounded-xl border border-garden-dusty/50 bg-white/80 px-4 py-2.5 font-sans text-sm text-garden-charcoal focus:border-garden-olive focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-sans text-xs font-medium uppercase tracking-wider text-garden-olive">
                    Attendance
                  </label>
                  <select
                    value={attending}
                    onChange={(e) => setAttending(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-garden-dusty/50 bg-white/80 px-3 py-2.5 font-sans text-sm text-garden-charcoal focus:border-garden-olive focus:outline-none"
                  >
                    <option>Joyfully Accepts</option>
                    <option>Regretfully Declines</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-sans text-xs font-medium uppercase tracking-wider text-garden-olive">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-garden-dusty/50 bg-white/80 px-3 py-2.5 font-sans text-sm text-garden-charcoal focus:border-garden-olive focus:outline-none"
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
                <label className="mb-1 block font-sans text-xs font-medium uppercase tracking-wider text-garden-olive">
                  Message (Optional)
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a note for Diya & Rohan..."
                  className="w-full rounded-xl border border-garden-dusty/50 bg-white/80 px-4 py-2.5 font-sans text-sm text-garden-charcoal focus:border-garden-olive focus:outline-none"
                />
              </div>

              {status === "error" && (
                <p className="font-sans text-xs text-red-700">
                  Unable to reach the configured RSVP endpoint. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-garden-olive px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-garden-ivory transition-colors hover:bg-garden-charcoal"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === "submitting" ? "Sending..." : "Confirm Attendance"}
                </span>
              </button>
            </form>
          )}

          <div className="mt-7 border-t border-garden-dusty/35 pt-5 text-center">
            <p className="font-serif text-base text-garden-charcoal">
              {weddingConfig.venue.name}
            </p>
            <p className="text-xs text-garden-charcoal/70">
              {weddingConfig.venue.address}
            </p>
            <a
              href={weddingConfig.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-garden-olive hover:underline"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>View Venue Map</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
