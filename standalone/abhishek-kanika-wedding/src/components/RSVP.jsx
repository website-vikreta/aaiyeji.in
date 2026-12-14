import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export default function RSVP({ reducedMotion = false }) {
  const [guestName, setGuestName] = useState('');
  const [attendees, setAttendees] = useState('2');
  const [attendance, setAttendance] = useState('Joyfully Accepts');
  const [dietary, setDietary] = useState('Vegetarian');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setError('Please enter your name before releasing your lantern.');
      return;
    }
    const countNum = Number(attendees);
    if (!Number.isFinite(countNum) || countNum < 1 || countNum > 10) {
      setError('Please select between 1 and 10 attendees.');
      return;
    }
    setError('');
    setSubmittedData({
      guestName: trimmed,
      attendees: countNum,
      attendance,
      dietary,
      message: message.trim(),
    });
  };

  return (
    <section
      id="rsvp"
      className="relative py-24 sm:py-32 px-6 bg-ivory overflow-hidden"
    >
      <div className="max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-magenta mb-3">
            RSVP
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-ink font-normal">
            Release Your Lantern With Us
          </h2>
          <p className="font-sans text-sm sm:text-base text-ink/70 mt-3">
            Kindly confirm your presence by 1st October 2027.
          </p>
        </div>

        <div className="relative bg-white/75 backdrop-blur-sm border border-coral/30 p-7 sm:p-11 shadow-[0_20px_55px_rgba(49,27,30,0.08)]">
          {/* Glowing Lantern Release Animation upon Submission */}
          {submittedData && !reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-12 z-30 w-24 rsvp-lantern-release"
            >
              <img
                src="/assets/lantern/lantern-01.webp"
                alt=""
                className="w-full h-auto lantern-glow"
              />
            </div>
          )}

          {submittedData ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-11 h-11 text-deepOcean mx-auto" />
              <h3 className="font-serif text-3xl text-ink">
                Thank you, {submittedData.guestName}
              </h3>
              <p className="font-sans text-sm sm:text-base text-ink/80 max-w-md mx-auto leading-relaxed">
                {submittedData.attendance === 'Joyfully Accepts'
                  ? `Your lantern is glowing in the Goa sky! We have noted ${submittedData.attendees} ${
                      submittedData.attendees === 1 ? 'guest' : 'guests'
                    } (${submittedData.dietary}) for Abhishek & Kanika’s celebration.`
                  : 'We will miss celebrating with you by the sea, and thank you for sending your warm wishes.'}
              </p>
              <p className="font-sans text-xs text-ink/55 pt-1">
                Preview confirmation only — no external backend is connected yet.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedData(null)}
                className="mt-4 inline-flex items-center px-6 py-2.5 border border-coral/50 text-ink font-sans text-xs tracking-[0.2em] uppercase hover:bg-coral hover:text-ivory transition-colors"
              >
                Update Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {error && (
                <p
                  role="alert"
                  className="text-sm text-magenta bg-magenta/10 border border-magenta/30 px-4 py-2.5"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="guest-name"
                    className="block font-sans text-xs tracking-[0.18em] uppercase text-ink/80 mb-2"
                  >
                    Guest Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-ivory/80 border border-coral/35 text-ink placeholder:text-ink/40 focus:outline-none focus:border-magenta"
                  />
                </div>

                <div>
                  <label
                    htmlFor="attendees"
                    className="block font-sans text-xs tracking-[0.18em] uppercase text-ink/80 mb-2"
                  >
                    Attendees
                  </label>
                  <select
                    id="attendees"
                    value={attendees}
                    onChange={(e) => setAttendees(e.target.value)}
                    className="w-full px-4 py-3 bg-ivory/80 border border-coral/35 text-ink focus:outline-none focus:border-magenta"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={String(n)}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="attendance"
                    className="block font-sans text-xs tracking-[0.18em] uppercase text-ink/80 mb-2"
                  >
                    Attendance Confirmation
                  </label>
                  <select
                    id="attendance"
                    value={attendance}
                    onChange={(e) => setAttendance(e.target.value)}
                    className="w-full px-4 py-3 bg-ivory/80 border border-coral/35 text-ink focus:outline-none focus:border-magenta"
                  >
                    <option value="Joyfully Accepts">Joyfully Accepts</option>
                    <option value="Regretfully Declines">Regretfully Declines</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dietary"
                    className="block font-sans text-xs tracking-[0.18em] uppercase text-ink/80 mb-2"
                  >
                    Dietary Preferences
                  </label>
                  <select
                    id="dietary"
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="w-full px-4 py-3 bg-ivory/80 border border-coral/35 text-ink focus:outline-none focus:border-magenta"
                  >
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Jain Vegetarian">Jain Vegetarian</option>
                    <option value="Vegan">Vegan</option>
                    <option value="No Restrictions">No Restrictions</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block font-sans text-xs tracking-[0.18em] uppercase text-ink/80 mb-2"
                >
                  Optional Message
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a blessing or a wish for the couple..."
                  className="w-full px-4 py-3 bg-ivory/80 border border-coral/35 text-ink placeholder:text-ink/40 focus:outline-none focus:border-magenta"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-magenta to-lanternOrange text-ivory font-sans text-xs tracking-[0.22em] uppercase hover:opacity-95 transition-opacity shadow-md"
                >
                  <Send className="w-4 h-4" />
                  Send Wishes &amp; RSVP
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
