import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';
import { weddingData } from '../config/weddingData';

export default function ClosingBlessingsSection({ reducedMotion = false }) {
  const [guestName, setGuestName] = useState('');
  const [attendees, setAttendees] = useState('2');
  const [status, setStatus] = useState('Joyfully Attending');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setError('Please enter your name to send your blessings.');
      return;
    }
    setError('');
    setSubmitted({
      guestName: trimmed,
      attendees: Number(attendees),
      status,
      note: note.trim(),
    });
  };

  return (
    <footer
      id="closing-blessings"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#F6EDE0]"
    >
      {/* Sharp Closing Blessings Photograph */}
      <img
        src="/assets/umbrella/06_closing_blessings.webp"
        alt="Golden-hour courtyard colonnade with lit brass diya, coconut kalash, jasmine, and red roses"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-right-bottom md:object-center select-none pointer-events-none"
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-10 py-20 sm:py-24 md:pr-[34%]"
      >
        <div className="max-w-xl space-y-6 bg-[#F8F1E5]/[0.95] border border-gold/55 p-6 sm:p-9 shadow-[0_20px_50px_rgba(58,26,30,0.14)]">
          <div>
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-gold font-semibold">
              With Gratitude &amp; Blessings
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-burgundy font-semibold mt-2 leading-tight">
              {weddingData.closing.closingLine}
            </h2>
            <p className="font-sans text-sm sm:text-base text-espresso/85 leading-relaxed mt-3">
              {weddingData.closing.thankYou}
            </p>
          </div>

          <div className="pt-4 border-t border-gold/35">
            <h3 className="font-serif text-2xl sm:text-3xl text-espresso font-semibold mb-1">
              Kindly RSVP
            </h3>
            <p className="font-sans text-xs text-espresso/70 mb-5">
              Please respond by {weddingData.date.rsvpDeadline}
            </p>

            {submitted ? (
              <div className="py-4 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-leaf mx-auto" />
                <p className="font-serif text-2xl text-burgundy">
                  Thank you, {submitted.guestName}
                </p>
                <p className="font-sans text-sm text-espresso/80">
                  Preview recorded: {submitted.status} ({submitted.attendees}{' '}
                  {submitted.attendees === 1 ? 'guest' : 'guests'}).
                </p>
                <p className="font-sans text-xs text-espresso/60">
                  Connect a form backend or WhatsApp webhook in{' '}
                  <code>ClosingBlessingsSection.jsx</code> to store live responses.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center px-5 py-2 border border-gold text-burgundy font-sans text-xs tracking-[0.18em] uppercase hover:bg-burgundy hover:text-ivory transition-colors"
                >
                  Edit Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <p role="alert" className="text-xs text-vermilion bg-vermilion/10 px-3 py-2">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="closing-guest-name"
                      className="block font-sans text-[11px] tracking-[0.16em] uppercase text-espresso/80 mb-1"
                    >
                      Guest Name
                    </label>
                    <input
                      id="closing-guest-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 bg-ivory border border-gold/55 text-sm text-espresso focus:outline-none focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="closing-attendees"
                      className="block font-sans text-[11px] tracking-[0.16em] uppercase text-espresso/80 mb-1"
                    >
                      Guests
                    </label>
                    <select
                      id="closing-attendees"
                      value={attendees}
                      onChange={(e) => setAttendees(e.target.value)}
                      className="w-full px-3 py-2.5 bg-ivory border border-gold/55 text-sm text-espresso focus:outline-none focus:border-burgundy"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={String(n)}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="closing-status"
                    className="block font-sans text-[11px] tracking-[0.16em] uppercase text-espresso/80 mb-1"
                  >
                    Attendance
                  </label>
                  <select
                    id="closing-status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-gold/55 text-sm text-espresso focus:outline-none focus:border-burgundy"
                  >
                    <option value="Joyfully Attending">Joyfully Attending</option>
                    <option value="Sending Warm Wishes">Sending Warm Wishes</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="closing-note"
                    className="block font-sans text-[11px] tracking-[0.16em] uppercase text-espresso/80 mb-1"
                  >
                    Blessings / Message
                  </label>
                  <textarea
                    id="closing-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share your blessings for Kritika & Rohan..."
                    className="w-full px-3.5 py-2 bg-ivory border border-gold/55 text-sm text-espresso focus:outline-none focus:border-burgundy"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-burgundy text-ivory font-sans text-xs tracking-[0.2em] uppercase hover:bg-vermilion transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  Confirm RSVP
                </button>
              </form>
            )}
          </div>

          <div className="pt-2 border-t border-gold/30">
            <p className="font-serif italic text-xl text-burgundy">
              {weddingData.closing.blessingsLine}
            </p>
            <p className="font-sans text-[11px] tracking-[0.24em] uppercase text-espresso/70 mt-1">
              {weddingData.couple.display} • {weddingData.date.display}
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
