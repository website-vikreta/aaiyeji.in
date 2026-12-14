import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Compass, ExternalLink, MapPin, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function RajasthaniArchScene({ reducedMotion = false }) {
  const [guestName, setGuestName] = useState('');
  const [attendees, setAttendees] = useState('2');
  const [attendance, setAttendance] = useState('Joyfully Accepts');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setError('Please enter your name to submit your RSVP.');
      return;
    }
    const count = Number(attendees);
    if (!Number.isFinite(count) || count < 1 || count > 10) {
      setError('Please select between 1 and 10 attendees.');
      return;
    }
    setError('');
    setSubmitted({
      guestName: trimmed,
      attendees: count,
      attendance,
      message: message.trim(),
    });
  };

  return (
    <section
      id="rajasthani-arch"
      className="relative py-24 sm:py-32 px-4 sm:px-6 paper-surface border-t border-antiqueGold/35 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ornamental-overlay opacity-[0.09]"
      />

      {/* Isolated Transparent Botanical & Royal Accents */}
      <img
        src="/assets/decorations/bougainvillea.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none select-none hidden md:block absolute top-8 left-0 w-44 lg:w-56 z-10"
      />
      <img
        src="/assets/decorations/lantern.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none select-none hidden sm:block absolute top-0 right-6 lg:right-16 w-16 lg:w-20 z-10"
      />
      <img
        src="/assets/decorations/peacock.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none select-none hidden lg:block absolute bottom-8 left-6 w-44 z-10"
      />
      <img
        src="/assets/decorations/marigold-urli.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none select-none hidden lg:block absolute bottom-10 right-10 w-36 z-10"
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative z-20 max-w-3xl mx-auto"
      >
        {/* Ornate Indian Arch Container */}
        <div className="bg-ivory/92 border-2 border-antiqueGold/75 px-6 sm:px-12 pt-14 pb-12 shadow-[0_24px_65px_rgba(58,29,36,0.14)] rounded-t-[200px]">
          <div className="text-center max-w-xl mx-auto">
            <img
              src="/assets/decorations/doves.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="w-32 sm:w-40 mx-auto mb-3 pointer-events-none select-none"
            />
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-deepRose">
              The Royal Invitation &amp; Venue
            </p>
            <h2 className="font-cormorant text-4xl sm:text-5xl font-semibold text-ink mt-2">
              {weddingConfig.couple.displayNames}
            </h2>
            <p className="mt-4 font-sans text-sm sm:text-base text-ink/85 leading-relaxed">
              {weddingConfig.wedding.invitationMessage}
            </p>

            {/* Venue Details */}
            <div className="mt-7 py-5 border-y border-antiqueGold/45 space-y-2">
              <p className="font-playfair text-xl sm:text-2xl text-ink">
                {weddingConfig.wedding.venueName}
              </p>
              <p className="inline-flex items-center justify-center gap-1.5 font-sans text-xs sm:text-sm text-forest">
                <MapPin className="w-4 h-4 text-deepRose shrink-0" />
                <span>{weddingConfig.wedding.venueAddress}</span>
              </p>
              <div className="pt-2">
                <a
                  href={weddingConfig.wedding.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest text-ivory font-sans text-xs tracking-[0.2em] uppercase hover:bg-deepRose transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  Get Directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* RSVP Form */}
          <div id="rsvp" className="mt-10 max-w-xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="font-cormorant text-3xl font-semibold text-ink">
                Kindly Respond (RSVP)
              </h3>
              <p className="font-sans text-xs sm:text-sm text-ink/70 mt-1">
                Please confirm by {weddingConfig.wedding.rsvpDeadline}
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-ivory border border-antiqueGold text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
                <h4 className="font-cormorant text-3xl text-ink font-semibold">
                  Thank you, {submitted.guestName}
                </h4>
                <p className="font-sans text-sm text-ink/85">
                  Recorded preview: {submitted.attendance} ({submitted.attendees}{' '}
                  {submitted.attendees === 1 ? 'guest' : 'guests'}).
                </p>
                <p className="font-sans text-xs text-ink/60">
                  Note: No backend endpoint is configured yet. Connect a form handler or API
                  endpoint in <code>RajasthaniArchScene.jsx</code> to persist responses.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-2 inline-flex items-center px-5 py-2 border border-antiqueGold text-deepRose font-sans text-xs tracking-[0.18em] uppercase hover:bg-deepRose hover:text-ivory transition-colors"
                >
                  Edit Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <p
                    role="alert"
                    className="text-sm text-deepRose bg-deepRose/10 border border-deepRose/30 px-4 py-2"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rsvp-name"
                      className="block font-sans text-xs tracking-[0.16em] uppercase text-ink/80 mb-1.5"
                    >
                      Guest Name
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 bg-ivory border border-antiqueGold/60 text-ink focus:outline-none focus:border-deepRose"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block font-sans text-xs tracking-[0.16em] uppercase text-ink/80 mb-1.5"
                    >
                      Attendees
                    </label>
                    <select
                      id="rsvp-guests"
                      value={attendees}
                      onChange={(e) => setAttendees(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-ivory border border-antiqueGold/60 text-ink focus:outline-none focus:border-deepRose"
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
                    htmlFor="rsvp-attendance"
                    className="block font-sans text-xs tracking-[0.16em] uppercase text-ink/80 mb-1.5"
                  >
                    Attendance Confirmation
                  </label>
                  <select
                    id="rsvp-attendance"
                    value={attendance}
                    onChange={(e) => setAttendance(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-antiqueGold/60 text-ink focus:outline-none focus:border-deepRose"
                  >
                    <option value="Joyfully Accepts">Joyfully Accepts</option>
                    <option value="Regretfully Declines">Regretfully Declines</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-note"
                    className="block font-sans text-xs tracking-[0.16em] uppercase text-ink/80 mb-1.5"
                  >
                    Optional Message
                  </label>
                  <textarea
                    id="rsvp-note"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your blessings or arrival notes..."
                    className="w-full px-3.5 py-2.5 bg-ivory border border-antiqueGold/60 text-ink focus:outline-none focus:border-deepRose"
                  />
                </div>

                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-8 py-3 bg-deepRose text-ivory font-sans text-xs tracking-[0.22em] uppercase hover:bg-forest transition-colors shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    Submit RSVP
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
