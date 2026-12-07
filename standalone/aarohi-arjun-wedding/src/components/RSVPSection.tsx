'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { ArchCorner, OrnamentalDivider, StaircaseSpine } from './PalaceOrnament';

export default function RSVPSection() {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<'accept' | 'decline'>('accept');
  const [guestCount, setGuestCount] = useState('2');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    name: string;
    attendance: 'accept' | 'decline';
    guestCount: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name to confirm your RSVP.');
      return;
    }
    const count = Number(guestCount);
    if (attendance === 'accept' && (!count || count < 1 || count > 10)) {
      setError('Please enter a valid number of guests (1–10).');
      return;
    }
    setError('');
    setSubmitted({
      name: name.trim(),
      attendance,
      guestCount,
    });
  };

  return (
    <section id="rsvp" className="relative px-4 sm:px-6 py-8">
      <StaircaseSpine label="Kindly Respond" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9 }}
        className="relative max-w-xl mx-auto heritage-frame p-6 sm:p-11"
      >
        <div className="relative border border-[#C9A45C]/40 p-6 sm:p-9">
          <div className="absolute top-2 left-2">
            <ArchCorner position="tl" />
          </div>
          <div className="absolute top-2 right-2">
            <ArchCorner position="tr" />
          </div>
          <div className="absolute bottom-2 left-2">
            <ArchCorner position="bl" />
          </div>
          <div className="absolute bottom-2 right-2">
            <ArchCorner position="br" />
          </div>

          <div className="text-center mb-7">
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#C9A45C]">
              Royal Response Card
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl tracking-[0.06em] text-[#F5EAD5]">
              RSVP
            </h2>
            <OrnamentalDivider className="w-36 mx-auto mt-3" />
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
                    htmlFor="rsvp-name"
                    className="block text-[11px] tracking-[0.22em] uppercase text-[#E5C994] mb-1.5"
                  >
                    Guest Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g. Kabir & Naina Verma"
                    className="w-full bg-[#291010]/85 border border-[#C9A45C]/45 px-4 py-3 text-sm text-[#F5EAD5] placeholder:text-[#D8C5A2]/40 focus:outline-none focus:border-[#E5C994]"
                  />
                </div>

                <div>
                  <span className="block text-[11px] tracking-[0.22em] uppercase text-[#E5C994] mb-2">
                    Attendance Status
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttendance('accept')}
                      className={`py-3 px-4 border text-xs tracking-[0.18em] uppercase transition-colors ${
                        attendance === 'accept'
                          ? 'bg-[#C9A45C] text-[#291010] border-[#C9A45C] font-semibold'
                          : 'bg-[#291010]/70 text-[#D8C5A2] border-[#C9A45C]/40 hover:border-[#C9A45C]'
                      }`}
                    >
                      Joyfully Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance('decline')}
                      className={`py-3 px-4 border text-xs tracking-[0.18em] uppercase transition-colors ${
                        attendance === 'decline'
                          ? 'bg-[#70503A] text-[#F5EAD5] border-[#C9A45C] font-semibold'
                          : 'bg-[#291010]/70 text-[#D8C5A2] border-[#C9A45C]/40 hover:border-[#C9A45C]'
                      }`}
                    >
                      Regretfully Decline
                    </button>
                  </div>
                </div>

                {attendance === 'accept' && (
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-[11px] tracking-[0.22em] uppercase text-[#E5C994] mb-1.5"
                    >
                      Number of Guests
                    </label>
                    <input
                      id="rsvp-guests"
                      type="number"
                      min={1}
                      max={10}
                      value={guestCount}
                      onChange={(e) => {
                        setGuestCount(e.target.value);
                        if (error) setError('');
                      }}
                      className="w-full bg-[#291010]/85 border border-[#C9A45C]/45 px-4 py-3 text-sm text-[#F5EAD5] focus:outline-none focus:border-[#E5C994]"
                    />
                  </div>
                )}

                {error && <p className="text-xs text-[#E5C994]">{error}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#C9A45C] text-[#291010] hover:bg-[#E5C994] font-sans text-xs tracking-[0.26em] uppercase font-semibold transition-colors shadow-lg"
                >
                  Confirm RSVP
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="rsvp-confirmed"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-5 space-y-4"
              >
                <CheckCircle2 className="w-10 h-10 text-[#C9A45C] mx-auto" />
                <h3 className="font-display text-2xl sm:text-3xl text-[#F5EAD5]">
                  {submitted.attendance === 'accept'
                    ? `With joy, we await you, ${submitted.name}.`
                    : `Thank you for your warm wishes, ${submitted.name}.`}
                </h3>
                <p className="font-sans text-sm text-[#D8C5A2]/90 max-w-md mx-auto leading-relaxed">
                  {submitted.attendance === 'accept'
                    ? `Your royal RSVP for ${submitted.guestCount} ${
                        Number(submitted.guestCount) === 1 ? 'guest' : 'guests'
                      } in Jaipur has been recorded locally.`
                    : 'You will be warmly remembered during our celebrations in Jaipur.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9A45C] hover:text-[#E5C994] underline underline-offset-4"
                >
                  Update Response
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
