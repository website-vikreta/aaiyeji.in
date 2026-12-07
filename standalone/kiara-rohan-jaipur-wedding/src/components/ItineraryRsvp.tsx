'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stamp } from 'lucide-react';

export default function ItineraryRsvp() {
  const [guestName, setGuestName] = useState('');
  const [attendees, setAttendees] = useState('2');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [reserved, setReserved] = useState<{
    guestName: string;
    attendees: string;
    attending: 'yes' | 'no';
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Please enter your name for the guest manifest.');
      return;
    }
    const count = Number(attendees);
    if (attending === 'yes' && (!count || count < 1 || count > 10)) {
      setError('Please enter between 1 and 10 attendees.');
      return;
    }
    setError('');
    setReserved({ guestName: guestName.trim(), attendees, attending });
  };

  return (
    <section id="rsvp" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#FFF5ED]">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85 }}
        className="max-w-xl mx-auto border-2 border-[#71866A] bg-[#B8C9A8]/25 p-7 sm:p-11"
      >
        <div className="mb-8 text-center">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#A76B78]">
            PASSENGER MANIFEST · RSVP
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl text-[#354B3A]">
            Confirm Your Place
          </h2>
          <p className="mt-2 font-sans text-xs text-[#71866A]">
            Frontend demo — reservations are confirmed locally in your browser.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!reserved ? (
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
                  htmlFor="exp-name"
                  className="block text-[11px] tracking-[0.2em] uppercase text-[#354B3A] mb-1.5 font-medium"
                >
                  Guest Name *
                </label>
                <input
                  id="exp-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="e.g. Kabir & Diya Rathore"
                  className="w-full bg-[#FFF5ED] border border-[#71866A]/55 px-3.5 py-2.5 text-sm text-[#354B3A] focus:outline-none focus:border-[#A76B78]"
                />
              </div>

              <div>
                <span className="block text-[11px] tracking-[0.2em] uppercase text-[#354B3A] mb-2 font-medium">
                  Attendance Confirmation *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    className={`py-2.5 px-4 border text-xs tracking-[0.18em] uppercase transition-colors ${
                      attending === 'yes'
                        ? 'bg-[#354B3A] text-[#FFF5ED] border-[#354B3A]'
                        : 'bg-[#FFF5ED] text-[#354B3A] border-[#71866A]/50'
                    }`}
                  >
                    Joyfully Boarding
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    className={`py-2.5 px-4 border text-xs tracking-[0.18em] uppercase transition-colors ${
                      attending === 'no'
                        ? 'bg-[#A76B78] text-[#FFF5ED] border-[#A76B78]'
                        : 'bg-[#FFF5ED] text-[#354B3A] border-[#71866A]/50'
                    }`}
                  >
                    Sending Wishes
                  </button>
                </div>
              </div>

              {attending === 'yes' && (
                <div>
                  <label
                    htmlFor="exp-count"
                    className="block text-[11px] tracking-[0.2em] uppercase text-[#354B3A] mb-1.5 font-medium"
                  >
                    Number of Attendees *
                  </label>
                  <input
                    id="exp-count"
                    type="number"
                    min={1}
                    max={10}
                    value={attendees}
                    onChange={(e) => setAttendees(e.target.value)}
                    className="w-full bg-[#FFF5ED] border border-[#71866A]/55 px-3.5 py-2.5 text-sm text-[#354B3A] focus:outline-none focus:border-[#A76B78]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="exp-msg"
                  className="block text-[11px] tracking-[0.2em] uppercase text-[#354B3A] mb-1.5 font-medium"
                >
                  Message for the Couple
                </label>
                <textarea
                  id="exp-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Leave a postcard note for Kiara & Rohan..."
                  className="w-full bg-[#FFF5ED] border border-[#71866A]/55 px-3.5 py-2.5 text-sm text-[#354B3A] focus:outline-none focus:border-[#A76B78] resize-none"
                />
              </div>

              {error && <p className="text-xs text-[#A76B78] font-medium">{error}</p>}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#A76B78] text-[#FFF5ED] hover:bg-[#354B3A] text-xs tracking-[0.24em] uppercase font-medium transition-colors"
              >
                Reserve My Place
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="rsvp-reserved"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-4"
            >
              <motion.div
                initial={{ rotate: -25, scale: 1.4 }}
                animate={{ rotate: -6, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 14 }}
                className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#A76B78] text-[#A76B78] font-sans text-xs tracking-[0.24em] uppercase"
              >
                <Stamp className="w-4 h-4" />
                CONFIRMED · JAIPUR
              </motion.div>

              <h3 className="font-heading text-2xl sm:text-3xl text-[#354B3A]">
                {reserved.attending === 'yes'
                  ? 'Your place in our celebration is reserved!'
                  : `Thank you for your warm note, ${reserved.guestName}.`}
              </h3>

              <p className="font-sans text-sm text-[#71866A]">
                {reserved.attending === 'yes'
                  ? `${reserved.guestName} · ${reserved.attendees} ${
                      Number(reserved.attendees) === 1 ? 'seat' : 'seats'
                    } noted locally for Jaipur.`
                  : 'We will carry your blessings with us to the Pink City.'}
              </p>

              <button
                type="button"
                onClick={() => setReserved(null)}
                className="font-sans text-xs tracking-[0.2em] uppercase text-[#A76B78] underline underline-offset-4"
              >
                Edit Manifest
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
