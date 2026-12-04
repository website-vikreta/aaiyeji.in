'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

export default function RsvpSection() {
  const [guestName, setGuestName] = useState('');
  const [attendees, setAttendees] = useState('2');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    guestName: string;
    attendees: string;
    attending: 'yes' | 'no';
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Please enter your name.');
      return;
    }
    const count = Number(attendees);
    if (attending === 'yes' && (!count || count < 1 || count > 10)) {
      setError('Please enter between 1 and 10 attendees.');
      return;
    }
    setError('');
    setSubmitted({
      guestName: guestName.trim(),
      attendees,
      attending,
    });
  };

  return (
    <section id="rsvp" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#F8F1E8]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85 }}
        className="max-w-xl mx-auto bg-[#F5DDE2]/45 border border-[#783F52]/25 p-7 sm:p-11"
      >
        <div className="text-center mb-8">
          <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#783F52]">
            RSVP · Liner Notes
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl text-[#304D3C]">
            Save Your Seat at the Premiere
          </h2>
          <p className="mt-2 font-sans text-xs text-[#304D3C]/65">
            Frontend demo — responses are confirmed locally in your browser.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="rsvp-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 font-sans"
            >
              <div>
                <label
                  htmlFor="rsvp-guest"
                  className="block text-[11px] tracking-[0.2em] uppercase text-[#783F52] mb-1.5 font-medium"
                >
                  Guest Name *
                </label>
                <input
                  id="rsvp-guest"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="e.g. Tara & Siddharth Nair"
                  className="w-full bg-[#F8F1E8] border border-[#A9B99C] px-3.5 py-2.5 text-sm text-[#304D3C] focus:outline-none focus:border-[#783F52]"
                />
              </div>

              <div>
                <span className="block text-[11px] tracking-[0.2em] uppercase text-[#783F52] mb-2 font-medium">
                  Attendance Confirmation *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    className={`py-2.5 px-4 border text-xs tracking-[0.18em] uppercase transition-colors ${
                      attending === 'yes'
                        ? 'bg-[#304D3C] text-[#F8F1E8] border-[#304D3C]'
                        : 'bg-[#F8F1E8] text-[#304D3C] border-[#A9B99C]'
                    }`}
                  >
                    Joyfully Attending
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    className={`py-2.5 px-4 border text-xs tracking-[0.18em] uppercase transition-colors ${
                      attending === 'no'
                        ? 'bg-[#783F52] text-[#F8F1E8] border-[#783F52]'
                        : 'bg-[#F8F1E8] text-[#304D3C] border-[#A9B99C]'
                    }`}
                  >
                    Unable to Attend
                  </button>
                </div>
              </div>

              {attending === 'yes' && (
                <div>
                  <label
                    htmlFor="rsvp-count"
                    className="block text-[11px] tracking-[0.2em] uppercase text-[#783F52] mb-1.5 font-medium"
                  >
                    Number of Attendees *
                  </label>
                  <input
                    id="rsvp-count"
                    type="number"
                    min={1}
                    max={10}
                    value={attendees}
                    onChange={(e) => setAttendees(e.target.value)}
                    className="w-full bg-[#F8F1E8] border border-[#A9B99C] px-3.5 py-2.5 text-sm text-[#304D3C] focus:outline-none focus:border-[#783F52]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="rsvp-msg"
                  className="block text-[11px] tracking-[0.2em] uppercase text-[#783F52] mb-1.5 font-medium"
                >
                  Message for the Couple
                </label>
                <textarea
                  id="rsvp-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Request a song for the Sangeet or share your wishes..."
                  className="w-full bg-[#F8F1E8] border border-[#A9B99C] px-3.5 py-2.5 text-sm text-[#304D3C] focus:outline-none focus:border-[#783F52] resize-none"
                />
              </div>

              {error && <p className="text-xs text-[#783F52] font-medium">{error}</p>}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#783F52] text-[#F8F1E8] hover:bg-[#304D3C] text-xs tracking-[0.24em] uppercase font-medium transition-colors"
              >
                Confirm RSVP
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="rsvp-done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                className="w-12 h-12 mx-auto rounded-full bg-[#304D3C] text-[#F8F1E8] flex items-center justify-center"
              >
                <Check className="w-5 h-5" />
              </motion.div>

              <h3 className="font-heading text-2xl sm:text-3xl text-[#304D3C]">
                {submitted.attending === 'yes'
                  ? `See you on the dance floor, ${submitted.guestName}!`
                  : `Thank you for your warm wishes, ${submitted.guestName}.`}
              </h3>

              <p className="font-sans text-sm text-[#304D3C]/80">
                {submitted.attending === 'yes'
                  ? `Confirmed locally for ${submitted.attendees} ${
                      Number(submitted.attendees) === 1 ? 'guest' : 'guests'
                    } in Udaipur.`
                  : 'We will miss you and carry your blessings with us.'}
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="font-sans text-xs tracking-[0.2em] uppercase text-[#783F52] underline underline-offset-4"
              >
                Edit Response
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
