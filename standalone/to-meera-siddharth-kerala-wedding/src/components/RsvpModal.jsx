import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, X } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function RsvpModal({ open, onClose }) {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [attending, setAttending] = useState("Joyfully Accepts");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim() || "A Loved One";
    const text = `Hello! RSVP for ${weddingConfig.couple.displayNames}'s Wedding (${weddingConfig.weddingDateDisplay}):\nName: ${cleanName}\nResponse: ${attending}\nGuests: ${guests}${
      note.trim() ? `\nNote: ${note.trim()}` : ""
    }`;
    const url = `https://wa.me/${weddingConfig.rsvp.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Wedding RSVP"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-kerala-ink/60 px-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="kasavu-paper relative w-full max-w-md rounded-3xl border border-kerala-champagne p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close RSVP"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-kerala-backwater hover:bg-kerala-sand"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="font-script text-3xl text-kerala-backwater">
              {weddingConfig.couple.displayNames}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-kerala-ink">
              Kindly Reply
            </h3>
            <p className="mt-1 font-sans text-xs text-kerala-backwater">
              {weddingConfig.weddingDateDisplay} · {weddingConfig.locationShort}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block font-sans text-xs font-medium uppercase tracking-wider text-kerala-backwater">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="min-h-[44px] w-full rounded-xl border border-kerala-champagne bg-kerala-ivory px-4 py-2.5 font-sans text-sm text-kerala-ink focus:border-kerala-backwater focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-sans text-xs font-medium uppercase tracking-wider text-kerala-backwater">
                    Response
                  </label>
                  <select
                    value={attending}
                    onChange={(e) => setAttending(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-kerala-champagne bg-kerala-ivory px-3 py-2.5 font-sans text-sm text-kerala-ink focus:border-kerala-backwater focus:outline-none"
                  >
                    <option>Joyfully Accepts</option>
                    <option>Regretfully Declines</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-sans text-xs font-medium uppercase tracking-wider text-kerala-backwater">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-kerala-champagne bg-kerala-ivory px-3 py-2.5 font-sans text-sm text-kerala-ink focus:border-kerala-backwater focus:outline-none"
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
                <label className="mb-1 block font-sans text-xs font-medium uppercase tracking-wider text-kerala-backwater">
                  Blessings or Note
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share a warm note or travel update..."
                  className="w-full rounded-xl border border-kerala-champagne bg-kerala-ivory px-4 py-2.5 font-sans text-sm text-kerala-ink focus:border-kerala-backwater focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-kerala-backwater px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-kerala-ivory transition-colors hover:bg-kerala-ink"
              >
                <Send className="h-4 w-4" />
                <span>Send RSVP via WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
