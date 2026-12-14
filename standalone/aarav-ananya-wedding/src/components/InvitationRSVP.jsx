import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { OrnamentalDivider } from './SwargAtmosphere';

const initialForm = {
  guestName: '',
  phone: '',
  guestCount: '1',
  attending: 'Joyfully Accept',
  events: [],
  dietary: weddingConfig.rsvp.dietaryOptions[0],
  message: '',
};

async function saveInvitationRsvp(payload) {
  const existing = JSON.parse(
    localStorage.getItem(weddingConfig.rsvp.storageKey) || '[]'
  );
  const record = {
    ...payload,
    id: `${Date.now()}`,
    submittedAt: new Date().toISOString(),
  };
  localStorage.setItem(
    weddingConfig.rsvp.storageKey,
    JSON.stringify([record, ...existing])
  );
  return record;
}

export default function InvitationRSVP() {
  const { rsvp } = weddingConfig;
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(null);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    try {
      const existing = JSON.parse(localStorage.getItem(rsvp.storageKey) || '[]');
      setSavedCount(existing.length);
    } catch {
      setSavedCount(0);
    }
  }, [rsvp.storageKey]);

  const toggleEvent = (ev) => {
    setForm((prev) => {
      const exists = prev.events.includes(ev);
      return {
        ...prev,
        events: exists ? prev.events.filter((x) => x !== ev) : [...prev.events, ev],
      };
    });
    if (errors.events) setErrors((prev) => ({ ...prev, events: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.guestName.trim() || form.guestName.trim().length < 2) {
      e.guestName = 'Kindly enter your full name.';
    }
    const digits = form.phone.replace(/[\s\-+()]/g, '');
    if (!digits || !/^\d{10,15}$/.test(digits)) {
      e.phone = 'Kindly enter a valid 10–15 digit phone number.';
    }
    const count = Number(form.guestCount);
    if (!Number.isInteger(count) || count < 1 || count > 15) {
      e.guestCount = 'Please enter between 1 and 15 guests.';
    }
    if (form.attending === 'Joyfully Accept' && form.events.length === 0) {
      e.events = 'Please select at least one celebration.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const rec = await saveInvitationRsvp(form);
    setConfirmed(rec);
    setSavedCount((c) => c + 1);
  };

  return (
    <section
      id="rsvp"
      className="relative py-20 sm:py-28 px-4 sm:px-8 bg-transparent border-t border-[#C69C4D]/25 overflow-hidden"
    >
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#9C7832] mb-2">
            {rsvp.eyebrow}
          </p>
          <h2 className="font-royal text-4xl sm:text-5xl text-[#214E3D] font-semibold">
            {rsvp.title}
          </h2>
          <OrnamentalDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl bg-[#FAF6F0]/95 backdrop-blur-sm border-2 border-[#C69C4D]/65 shadow-[0_20px_60px_rgba(156,120,50,0.12)] p-6 sm:p-12 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#C69C4D]/35 rounded-2xl"
          />

          <div className="relative z-10 flex justify-center mb-6">
            <svg viewBox="0 0 64 40" className="w-12 h-8">
              <path
                d="M32 4 C38 14, 42 22, 32 34 C22 22, 26 14, 32 4 Z"
                fill="#F6E2E0"
                stroke="#C69C4D"
                strokeWidth="1.4"
              />
              <path
                d="M14 20 C24 20, 28 26, 32 34 C22 32, 14 27, 14 20 Z"
                fill="#F6E2E0"
                stroke="#C69C4D"
                strokeWidth="1.2"
              />
              <path
                d="M50 20 C40 20, 36 26, 32 34 C42 32, 50 27, 50 20 Z"
                fill="#F6E2E0"
                stroke="#C69C4D"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          <AnimatePresence mode="wait">
            {confirmed ? (
              <motion.div
                key="rsvp-confirmed"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative z-10 text-center py-8"
              >
                <h3 className="font-royal text-2xl sm:text-4xl text-[#214E3D] font-semibold mb-3">
                  {rsvp.successHeadline}
                </h3>
                <p className="font-editorial text-xl text-[#3B2F2F] mb-5">
                  Thank you, <strong>{confirmed.guestName}</strong> ({confirmed.attending},{' '}
                  {confirmed.guestCount} guest{Number(confirmed.guestCount) > 1 ? 's' : ''}).
                </p>
                <p className="text-xs text-[#3B2F2F]/65 max-w-md mx-auto mb-8">
                  Saved locally in your browser ({savedCount} local{' '}
                  {savedCount === 1 ? 'entry' : 'entries'}). Connect a Google Sheets or backend endpoint for live host notifications.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm);
                    setConfirmed(null);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#214E3D] text-[#FDFBF7] text-xs uppercase tracking-[0.2em] hover:bg-[#9C7832] transition-colors cursor-pointer"
                >
                  Submit Another Response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="relative z-10 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="swarg-name"
                      className="block text-xs uppercase tracking-wider text-[#214E3D] font-semibold mb-1.5"
                    >
                      Guest Name *
                    </label>
                    <input
                      id="swarg-name"
                      type="text"
                      value={form.guestName}
                      onChange={(e) => {
                        setForm({ ...form, guestName: e.target.value });
                        if (errors.guestName) setErrors({ ...errors, guestName: '' });
                      }}
                      placeholder="e.g., Rohan Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#C69C4D]/40 text-[#3B2F2F] text-sm focus:outline-none focus:border-[#214E3D]"
                    />
                    {errors.guestName && (
                      <p className="mt-1 text-xs text-[#A65D57]">{errors.guestName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="swarg-phone"
                      className="block text-xs uppercase tracking-wider text-[#214E3D] font-semibold mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="swarg-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#C69C4D]/40 text-[#3B2F2F] text-sm focus:outline-none focus:border-[#214E3D]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#A65D57]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#214E3D] font-semibold mb-1.5">
                      Attendance Confirmation *
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {['Joyfully Accept', 'Regretfully Decline'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForm({ ...form, attending: opt })}
                          className={`py-3 px-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            form.attending === opt
                              ? 'bg-[#214E3D] text-[#FDFBF7] border-[#214E3D]'
                              : 'bg-white text-[#3B2F2F] border-[#C69C4D]/35 hover:border-[#214E3D]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="swarg-guests"
                      className="block text-xs uppercase tracking-wider text-[#214E3D] font-semibold mb-1.5"
                    >
                      Number of Guests *
                    </label>
                    <input
                      id="swarg-guests"
                      type="number"
                      min="1"
                      max="15"
                      value={form.guestCount}
                      onChange={(e) => {
                        setForm({ ...form, guestCount: e.target.value });
                        if (errors.guestCount) setErrors({ ...errors, guestCount: '' });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#C69C4D]/40 text-[#3B2F2F] text-sm focus:outline-none focus:border-[#214E3D]"
                    />
                    {errors.guestCount && (
                      <p className="mt-1 text-xs text-[#A65D57]">{errors.guestCount}</p>
                    )}
                  </div>
                </div>

                {form.attending === 'Joyfully Accept' && (
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#214E3D] font-semibold mb-2">
                      Events Attending *
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {rsvp.eventsList.map((ev) => {
                        const checked = form.events.includes(ev);
                        return (
                          <button
                            key={ev}
                            type="button"
                            onClick={() => toggleEvent(ev)}
                            className={`px-4 py-3 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#EEF5EE] border-[#214E3D] text-[#214E3D] font-medium'
                                : 'bg-white border-[#C69C4D]/35 text-[#3B2F2F]'
                            }`}
                          >
                            <span>{ev}</span>
                            <span>{checked ? '✓' : ''}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.events && (
                      <p className="mt-1 text-xs text-[#A65D57]">{errors.events}</p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="swarg-diet"
                    className="block text-xs uppercase tracking-wider text-[#214E3D] font-semibold mb-1.5"
                  >
                    Dietary Preferences
                  </label>
                  <select
                    id="swarg-diet"
                    value={form.dietary}
                    onChange={(e) => setForm({ ...form, dietary: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C69C4D]/40 text-[#3B2F2F] text-sm focus:outline-none focus:border-[#214E3D]"
                  >
                    {rsvp.dietaryOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="swarg-msg"
                    className="block text-xs uppercase tracking-wider text-[#214E3D] font-semibold mb-1.5"
                  >
                    Personal Message &amp; Blessings
                  </label>
                  <textarea
                    id="swarg-msg"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write a warm blessing for Aarav & Ananya..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C69C4D]/40 text-[#3B2F2F] text-sm focus:outline-none focus:border-[#214E3D]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-gradient-to-r from-[#214E3D] via-[#2E6953] to-[#214E3D] text-[#FDFBF7] text-xs sm:text-sm uppercase tracking-[0.22em] font-medium shadow-md hover:brightness-110 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Confirm Your Presence</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
