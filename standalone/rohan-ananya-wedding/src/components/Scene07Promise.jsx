import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import LanternMotif from './LanternMotif';

export default function Scene07Promise() {
  const { kanji, headline, message } = weddingConfig.finalPromise;
  const { groom, bride } = weddingConfig.couple;

  const [formState, setFormState] = useState({
    name: '',
    attending: 'yes',
    guests: '2',
    note: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="promise"
      className="relative overflow-hidden border-t border-[#c6a769]/25 bg-[#0d0c0b]/45 pt-20 pb-12 md:pt-28"
    >
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <LanternMotif label="永遠 · Guided by Lantern Light" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl border border-[#c6a769]/35 bg-[#100e0d]/94 px-6 py-8 shadow-2xl"
        >
          <p className="font-jp text-xs tracking-[0.35em] text-[#c6a769]">
            第七幕 · {kanji} · THE FINAL PROMISE
          </p>
          <h2 className="mt-4 font-serif-editorial text-3xl tracking-[0.14em] text-[#f7f3eb] uppercase sm:text-5xl">
            {headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#e6ded0] sm:text-base">
            {message}
          </p>
          <p className="mt-6 font-serif-editorial text-2xl tracking-[0.12em] text-[#c6a769]">
            {groom.name} &amp; {bride.name}
          </p>
        </motion.div>

        {/* RSVP Card */}
        <div className="mx-auto mt-10 max-w-xl border border-[#c6a769]/35 bg-[#100e0d]/96 p-6 text-left shadow-2xl sm:p-9">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#c6a769]" />
              <h3 className="mt-4 font-serif-editorial text-2xl tracking-[0.1em] text-[#f7f3eb] uppercase">
                With Deepest Gratitude
              </h3>
              <p className="mt-2 text-sm text-[#e6ded0] sm:text-base">
                Thank you, <span className="text-[#c6a769]">{formState.name}</span>. Your RSVP has been recorded with honour.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 border border-[#c6a769]/50 px-5 py-2 text-xs tracking-[0.2em] text-[#c6a769] uppercase hover:border-[#c6a769]"
              >
                Update Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="border-b border-[#c6a769]/20 pb-3 text-center">
                <p className="text-xs tracking-[0.28em] text-[#c6a769] uppercase">
                  R.S.V.P · Confirm Your Presence
                </p>
              </div>

              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-xs tracking-[0.2em] text-[#e6ded0] uppercase"
                >
                  Full Name *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="mt-1.5 w-full border border-[#c6a769]/30 bg-[#0d0c0b] px-4 py-3 text-sm text-[#f7f3eb] placeholder-[#7d7972] focus:border-[#c6a769] focus:outline-none sm:text-base"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rsvp-attending"
                    className="block text-xs tracking-[0.2em] text-[#e6ded0] uppercase"
                  >
                    Attendance
                  </label>
                  <select
                    id="rsvp-attending"
                    value={formState.attending}
                    onChange={(e) => setFormState({ ...formState, attending: e.target.value })}
                    className="mt-1.5 w-full border border-[#c6a769]/30 bg-[#0d0c0b] px-4 py-3 text-sm text-[#f7f3eb] focus:border-[#c6a769] focus:outline-none sm:text-base"
                  >
                    <option value="yes">Joyfully Accepts</option>
                    <option value="no">Regretfully Declines</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-xs tracking-[0.2em] text-[#e6ded0] uppercase"
                  >
                    Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    value={formState.guests}
                    onChange={(e) => setFormState({ ...formState, guests: e.target.value })}
                    className="mt-1.5 w-full border border-[#c6a769]/30 bg-[#0d0c0b] px-4 py-3 text-sm text-[#f7f3eb] focus:border-[#c6a769] focus:outline-none sm:text-base"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rsvp-note"
                  className="block text-xs tracking-[0.2em] text-[#e6ded0] uppercase"
                >
                  Blessings or Dietary Note
                </label>
                <textarea
                  id="rsvp-note"
                  rows={3}
                  value={formState.note}
                  onChange={(e) => setFormState({ ...formState, note: e.target.value })}
                  placeholder="Share a blessing for the couple..."
                  className="mt-1.5 w-full border border-[#c6a769]/30 bg-[#0d0c0b] px-4 py-3 text-sm text-[#f7f3eb] placeholder-[#7d7972] focus:border-[#c6a769] focus:outline-none sm:text-base"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2.5 border border-[#c6a769] bg-[#8c1d18] py-3.5 text-xs font-medium tracking-[0.26em] text-[#f7f3eb] uppercase transition-colors hover:bg-[#a1221c]"
              >
                <Send className="h-4 w-4" />
                <span>Send RSVP</span>
              </button>
            </form>
          )}
        </div>

        {/* Footer */}
        <footer className="mx-auto mt-16 max-w-xl border border-[#c6a769]/25 bg-[#100e0d]/94 px-6 py-6 text-center">
          <p className="font-jp text-xs tracking-[0.3em] text-[#c6a769]">
            {weddingConfig.brand.title} · {weddingConfig.brand.japaneseTitle}
          </p>
          <p className="mt-2 text-xs tracking-[0.18em] text-[#e6ded0]/80">
            {weddingConfig.brand.footerCredit}
          </p>
        </footer>
      </div>
    </section>
  );
}
