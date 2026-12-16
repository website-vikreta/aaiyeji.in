import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export default function RsvpSection() {
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [selectedEvents, setSelectedEvents] = useState(['Wedding Ceremony (6 Feb)', 'Reception (6 Feb)']);
  const [dietary, setDietary] = useState('Vegetarian');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleEvent = (eventLabel) => {
    setSelectedEvents((prev) =>
      prev.includes(eventLabel)
        ? prev.filter((item) => item !== eventLabel)
        : [...prev, eventLabel]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-parchment/45 border-t border-gold/35 overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-editorial text-[11px] tracking-[0.3em] uppercase text-gold mb-2">
            Kindly Respond
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-wine font-semibold">
            Royal Guest Registry
          </h2>
          <p className="mt-3 font-body text-sm sm:text-base text-olive">
            Please share your presence and blessings by 10th January 2027.
          </p>
        </div>

        <div className="bg-ivory border border-gold/65 p-6 sm:p-10 shadow-[0_20px_50px_rgba(59,16,28,0.1)]">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-olive mx-auto" />
              <h3 className="font-display text-3xl text-wine font-semibold">
                Your Place at the Palace is Reserved
              </h3>
              <p className="font-body text-base text-wine/85 max-w-md mx-auto">
                Thank you, <span className="font-semibold">{guestName}</span>. We have recorded{' '}
                {guestCount} {Number(guestCount) === 1 ? 'guest' : 'guests'} for{' '}
                {selectedEvents.length > 0 ? selectedEvents.join(', ') : 'our celebrations'}.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 inline-flex items-center px-5 py-2 border border-gold text-burgundy font-editorial text-xs tracking-[0.2em] uppercase hover:bg-burgundy hover:text-ivory transition-colors"
              >
                Edit Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="guestName"
                    className="block font-editorial text-[11px] tracking-[0.2em] uppercase text-wine mb-2"
                  >
                    Guest Name
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Maharani Meera & Family"
                    className="w-full px-4 py-3 bg-parchment/30 border border-gold/55 text-wine placeholder:text-wine/40 focus:outline-none focus:border-burgundy"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guestCount"
                    className="block font-editorial text-[11px] tracking-[0.2em] uppercase text-wine mb-2"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="guestCount"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full px-4 py-3 bg-parchment/30 border border-gold/55 text-wine focus:outline-none focus:border-burgundy"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={String(num)}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block font-editorial text-[11px] tracking-[0.2em] uppercase text-wine mb-3">
                  Events Attending
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {weddingData.rsvpEvents.map((eventLabel) => {
                    const checked = selectedEvents.includes(eventLabel);
                    return (
                      <label
                        key={eventLabel}
                        className={`flex items-center gap-3 px-4 py-2.5 border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-burgundy/10 border-burgundy text-wine'
                            : 'bg-parchment/20 border-gold/45 text-wine/80'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEvent(eventLabel)}
                          className="accent-burgundy w-4 h-4"
                        />
                        <span className="font-body text-sm">{eventLabel}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="dietary"
                  className="block font-editorial text-[11px] tracking-[0.2em] uppercase text-wine mb-2"
                >
                  Dietary Preferences
                </label>
                <select
                  id="dietary"
                  value={dietary}
                  onChange={(e) => setDietary(e.target.value)}
                  className="w-full px-4 py-3 bg-parchment/30 border border-gold/55 text-wine focus:outline-none focus:border-burgundy"
                >
                  <option value="Vegetarian">Royal Rajasthani Vegetarian</option>
                  <option value="Jain Vegetarian">Jain Vegetarian (No Root Vegetables)</option>
                  <option value="Vegan">Plant-Based / Vegan</option>
                  <option value="Non-Vegetarian">Vegetarian &amp; Non-Vegetarian</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="coupleMessage"
                  className="block font-editorial text-[11px] tracking-[0.2em] uppercase text-wine mb-2"
                >
                  Message to the Couple
                </label>
                <textarea
                  id="coupleMessage"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a blessing, a song request for the Sangeet, or a warm note..."
                  className="w-full px-4 py-3 bg-parchment/30 border border-gold/55 text-wine placeholder:text-wine/40 focus:outline-none focus:border-burgundy"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-8 py-3.5 bg-burgundy text-ivory border border-gold/70 font-editorial text-xs tracking-[0.24em] uppercase hover:bg-wine transition-colors shadow-md"
                >
                  <Send className="w-4 h-4 text-parchment" />
                  Confirm Royal RSVP
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
