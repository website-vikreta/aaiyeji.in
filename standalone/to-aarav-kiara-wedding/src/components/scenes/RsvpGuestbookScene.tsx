import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Info, Send, Sparkles, Star } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { soundEngine } from '../../audio/soundEngine';

interface GuestWish {
  id: string;
  name: string;
  wish: string;
  createdAt: string;
}

const STORAGE_RSVP_KEY = 'v6_neel_rsvp_demo';
const STORAGE_WISH_KEY = 'v6_neel_guestbook_demo';

const DEFAULT_WISHES: GuestWish[] = [
  {
    id: 'w1',
    name: 'Rohan & Meera',
    wish: 'Wishing your two universes an eternity of light, laughter, and adventure!',
    createdAt: 'Sample Star',
  },
  {
    id: 'w2',
    name: 'Vikram Kapoor',
    wish: 'Counting down the days to Udaipur. Cannot wait to celebrate with you both.',
    createdAt: 'Sample Star',
  },
];

export function RsvpGuestbookScene() {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestsCount, setGuestsCount] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['ceremony', 'reception']);
  const [dietary, setDietary] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRsvp, setSubmittedRsvp] = useState<Record<string, unknown> | null>(null);

  const [wishName, setWishName] = useState('');
  const [wishText, setWishText] = useState('');
  const [wishes, setWishes] = useState<GuestWish[]>(DEFAULT_WISHES);

  useEffect(() => {
    try {
      const savedRsvp = localStorage.getItem(STORAGE_RSVP_KEY);
      if (savedRsvp) setSubmittedRsvp(JSON.parse(savedRsvp));
      const savedWishes = localStorage.getItem(STORAGE_WISH_KEY);
      if (savedWishes) setWishes(JSON.parse(savedWishes));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRsvpSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (attending === 'yes' && selectedEvents.length === 0) {
      setError('Please select at least one celebration event you plan to attend.');
      return;
    }

    const payload = {
      name: name.trim(),
      attending,
      guestsCount: attending === 'yes' ? guestsCount : 0,
      events: attending === 'yes' ? selectedEvents : [],
      dietary: dietary.trim(),
      message: message.trim(),
      recordedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_RSVP_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }

    soundEngine.playPortalChime();
    setSubmittedRsvp(payload);
  };

  const handleAddWish = (e: FormEvent) => {
    e.preventDefault();
    if (wishName.trim().length < 2 || wishText.trim().length < 3) return;
    const next: GuestWish = {
      id: `w-${Date.now()}`,
      name: wishName.trim(),
      wish: wishText.trim(),
      createdAt: 'Saved Locally',
    };
    const updated = [next, ...wishes];
    setWishes(updated);
    try {
      localStorage.setItem(STORAGE_WISH_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    soundEngine.playHoloTap();
    setWishName('');
    setWishText('');
  };

  return (
    <section className="relative min-h-screen w-full bg-[#12060b] pt-24 pb-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="font-tech text-[11px] tracking-[0.3em] text-[#e5c17b] uppercase">
            🙏🏽 06 // RSVP Terminal &amp; Ashirwad Guestbook
          </p>
          <h2 className="font-display mt-1 text-2xl tracking-[0.14em] text-white sm:text-4xl">
            Confirm Your Presence
          </h2>
        </div>

        {/* Honest Demo Mode Banner */}
        <div className="glass-panel mx-auto mt-5 flex max-w-3xl items-start gap-3 rounded-2xl border-[#e5c17b]/35 p-4 text-xs text-[#f3dfd3]/85">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#e5c17b]" />
          <p>
            <strong>Local Demo Mode:</strong> No external RSVP backend is configured in{' '}
            <code>weddingConfig.ts</code>. Submissions and guestbook stars are validated and saved
            locally in your browser rather than transmitted to a shared server.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* RSVP Terminal */}
          <div className="glass-panel holo-border rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-xl text-white">RSVP Transmission</h3>
            {submittedRsvp ? (
              <div className="mt-5 rounded-2xl border border-[#e5c17b]/45 bg-[#e5c17b]/10 p-5">
                <div className="flex items-center gap-2 text-[#e5c17b]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-tech text-xs tracking-widest uppercase">
                    Demo RSVP Recorded Locally
                  </span>
                </div>
                <p className="mt-3 text-sm text-white">
                  Thank you, <strong>{String(submittedRsvp.name)}</strong>. Your local preview
                  response ({String(submittedRsvp.attending) === 'yes' ? 'Attending' : 'Unable to Attend'}) has been saved in this browser.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRsvp(null)}
                  className="mt-4 rounded-full border border-white/20 px-4 py-2 font-tech text-xs tracking-wider text-[#d8e4f8] uppercase"
                >
                  Edit Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block font-tech text-[11px] tracking-widest text-[#e5c17b] uppercase">
                    Guest Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    className={`rounded-xl border py-2.5 font-tech text-xs tracking-wider uppercase transition ${
                      attending === 'yes'
                        ? 'border-[#e5c17b] bg-[#e5c17b]/15 text-[#e5c17b]'
                        : 'border-white/15 text-[#f3dfd3]/70'
                    }`}
                  >
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    className={`rounded-xl border py-2.5 font-tech text-xs tracking-wider uppercase transition ${
                      attending === 'no'
                        ? 'border-[#d45079] bg-[#d45079]/15 text-[#d45079]'
                        : 'border-white/15 text-[#f3dfd3]/70'
                    }`}
                  >
                    Regretfully Declines
                  </button>
                </div>

                {attending === 'yes' && (
                  <>
                    <div>
                      <label className="block font-tech text-[11px] tracking-widest text-[#e5c17b] uppercase">
                        Number of Attendees
                      </label>
                      <select
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080d1a] px-4 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-tech text-[11px] tracking-widest text-[#e5c17b] uppercase">
                        Select Events
                      </label>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {weddingConfig.celebrations.map((ev) => {
                          const checked = selectedEvents.includes(ev.id);
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() => toggleEvent(ev.id)}
                              className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                                checked
                                  ? 'border-[#e5c17b]/75 bg-[#e5c17b]/12 text-white'
                                  : 'border-white/10 bg-black/30 text-[#f3dfd3]/70'
                              }`}
                            >
                              {ev.eventName}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block font-tech text-[11px] tracking-widest text-[#e5c17b] uppercase">
                        Dietary Requirements
                      </label>
                      <input
                        type="text"
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        placeholder="Vegetarian, Jain, Gluten-free, etc."
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block font-tech text-[11px] tracking-widest text-[#e5c17b] uppercase">
                    Message for the Couple
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Optional note..."
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs text-[#d946ef]">{error}</p>}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b91c48] via-[#e88424] to-[#e5c17b] py-3 font-tech text-xs font-semibold tracking-[0.2em] text-[#12060b] uppercase transition hover:opacity-95"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit Demo RSVP
                </button>
              </form>
            )}
          </div>

          {/* Digital Guestbook */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl text-white">Celestial Guestbook</h3>
              <Sparkles className="h-5 w-5 text-[#e5c17b]" />
            </div>
            <p className="mt-1 text-xs text-[#d8e4f8]/70">
              Leave a luminous wish star for {weddingConfig.couple.partnerA.name} &amp;{' '}
              {weddingConfig.couple.partnerB.name} (local browser demo).
            </p>

            <form onSubmit={handleAddWish} className="mt-4 space-y-3">
              <input
                type="text"
                value={wishName}
                onChange={(e) => setWishName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2 text-sm text-white focus:border-[#e5c17b] focus:outline-none"
              />
              <textarea
                rows={2}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="Write a blessing or wish..."
                className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2 text-sm text-white focus:border-[#e5c17b] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full border border-[#e5c17b]/60 bg-[#e5c17b]/15 px-5 py-2 font-tech text-xs tracking-widest text-[#e5c17b] uppercase"
              >
                Launch Wish Star
              </button>
            </form>

            <div className="mt-6 max-h-72 space-y-3 overflow-y-auto pr-1">
              {wishes.map((w) => (
                <div
                  key={w.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-display text-sm text-[#e5c17b]">
                      <Star className="h-3.5 w-3.5 fill-[#e5c17b]" />
                      {w.name}
                    </span>
                    <span className="font-tech text-[10px] text-[#d8e4f8]/50 uppercase">
                      {w.createdAt}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#d8e4f8]/85">{w.wish}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
