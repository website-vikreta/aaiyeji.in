import React, { useState } from 'react';
import { dholAudio } from '../audio/dholAudio';
import { WEDDING_CONFIG } from '../data/wedding';

export const RsvpPatrikaSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [guestsCount, setGuestsCount] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['Phere & Reception']);
  const [songRequest, setSongRequest] = useState('');
  const [blessingNote, setBlessingNote] = useState('');
  const [blessings, setBlessings] = useState(WEDDING_CONFIG.initialBlessings);
  const [submitted, setSubmitted] = useState(false);

  const ceremonyChoices = [
    'Haldi & Chooda',
    'Mehendi & Boliyan',
    'Sangeet & Cocktail',
    'Phere & Reception',
  ];

  const toggleEvent = (label: string) => {
    setSelectedEvents((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = guestName.trim() || 'Family & Friends';

    if (blessingNote.trim()) {
      setBlessings((prev) => [
        { name: cleanName, city: 'Patiala Guest', note: blessingNote.trim() },
        ...prev,
      ]);
    }

    dholAudio.playGhungroo();
    setSubmitted(true);
  };

  const buildWhatsAppLink = () => {
    const cleanName = guestName.trim() || 'Guest';
    const eventsText = selectedEvents.length ? selectedEvents.join(', ') : 'All Ceremonies';
    const songPart = songRequest.trim() ? ` | DJ Song Request: "${songRequest.trim()}"` : '';
    const msg = `Sat Sri Akal! ${cleanName} (${guestsCount} guests) confirming RSVP for ${WEDDING_CONFIG.groom.firstName} & ${WEDDING_CONFIG.bride.firstName}'s wedding (${eventsText}).${songPart} ${WEDDING_CONFIG.rsvp.hashtag}`;
    return `https://wa.me/${WEDDING_CONFIG.rsvp.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="rsvp" className="rsvp-section">
      <div className="ed-container">
        <div className="ed-reveal" style={{ marginBottom: '3.5rem', maxWidth: '640px' }}>
          <p className="eyebrow" style={{ margin: '0 0 0.85rem' }}>
            Kindly Respond by {WEDDING_CONFIG.rsvp.deadline}
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2.3rem, 4.6vw, 3.8rem)',
              fontWeight: 400,
              lineHeight: 1.06,
              margin: '0 0 1rem',
              color: '#451B27',
            }}
          >
            The Shagun Response
          </h2>
          <p
            className="font-editorial"
            style={{ fontSize: '1.22rem', lineHeight: 1.65, color: '#5C3A43', margin: 0 }}
          >
            Your presence is our most cherished blessing. Please share the celebrations you will
            grace and leave a note for Ranveer &amp; Meher.
          </p>
        </div>

        <div className="rsvp-layout">
          {/* Minimal Letterpress RSVP Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <label
                htmlFor="rsvp-name"
                className="eyebrow"
                style={{ display: 'block', color: '#451B27', marginBottom: '0.35rem' }}
              >
                Guest or Family Name
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Sardar Gurpreet Singh & Family"
                className="ed-input"
              />
            </div>

            <div>
              <span
                className="eyebrow"
                style={{ display: 'block', color: '#451B27', marginBottom: '0.75rem' }}
              >
                Number of Guests
              </span>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '1.4rem',
                  borderBottom: '1px solid rgba(69, 27, 39, 0.3)',
                  paddingBottom: '0.5rem',
                }}
              >
                <button
                  type="button"
                  onClick={() => setGuestsCount((c) => Math.max(1, c - 1))}
                  aria-label="Decrease guest count"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    fontSize: '1.25rem',
                    color: '#451B27',
                    cursor: 'pointer',
                    padding: '0 0.25rem',
                  }}
                >
                  −
                </button>
                <strong className="font-display" style={{ fontSize: '1.35rem', color: '#2C1119' }}>
                  {guestsCount}
                </strong>
                <button
                  type="button"
                  onClick={() => setGuestsCount((c) => Math.min(15, c + 1))}
                  aria-label="Increase guest count"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    fontSize: '1.25rem',
                    color: '#451B27',
                    cursor: 'pointer',
                    padding: '0 0.25rem',
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <span
                className="eyebrow"
                style={{ display: 'block', color: '#451B27', marginBottom: '0.85rem' }}
              >
                Ceremonies Attending
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                {ceremonyChoices.map((ev) => {
                  const active = selectedEvents.includes(ev);
                  return (
                    <button
                      key={ev}
                      type="button"
                      onClick={() => toggleEvent(ev)}
                      style={{
                        padding: '0.6rem 1.15rem',
                        border: active ? '1px solid #451B27' : '1px solid rgba(69, 27, 39, 0.28)',
                        background: active ? '#451B27' : 'transparent',
                        color: active ? '#F5F0E7' : '#2C1119',
                        fontSize: '0.8rem',
                        letterSpacing: '0.06em',
                        cursor: 'pointer',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {ev}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="song-request"
                className="eyebrow"
                style={{ display: 'block', color: '#451B27', marginBottom: '0.35rem' }}
              >
                Sangeet Track Request (Optional)
              </label>
              <input
                id="song-request"
                type="text"
                value={songRequest}
                onChange={(e) => setSongRequest(e.target.value)}
                placeholder="Gur Naal Ishq Mitha"
                className="ed-input"
              />
            </div>

            <div>
              <label
                htmlFor="blessing-note"
                className="eyebrow"
                style={{ display: 'block', color: '#451B27', marginBottom: '0.35rem' }}
              >
                Blessing for the Couple
              </label>
              <textarea
                id="blessing-note"
                rows={2}
                value={blessingNote}
                onChange={(e) => setBlessingNote(e.target.value)}
                placeholder="Warm wishes for Ranveer & Meher..."
                className="ed-input"
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', paddingTop: '0.5rem' }}>
              <button type="submit" className="btn-editorial-primary">
                Confirm Attendance
              </button>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial-outline"
                style={{ color: '#451B27', borderColor: 'rgba(69, 27, 39, 0.45)' }}
              >
                Send via WhatsApp ↗
              </a>
            </div>

            {submitted && (
              <div
                className="font-editorial"
                style={{
                  padding: '1.15rem 1.35rem',
                  borderLeft: '2px solid #AD8951',
                  backgroundColor: '#E8D9BE',
                  color: '#2C1119',
                  fontSize: '1.08rem',
                  lineHeight: 1.55,
                }}
              >
                Dhanwaad, {guestName || 'Dear Guest'}. Your response and blessing have been recorded.
                You may also tap &ldquo;Send via WhatsApp&rdquo; to notify the Gill &amp; Kapoor
                families directly.
              </div>
            )}
          </form>

          {/* Editorial Blessings Ledger */}
          <div
            style={{
              backgroundColor: '#E8D9BE',
              padding: '2.5rem 2rem',
              borderTop: '1px solid rgba(173, 137, 81, 0.45)',
            }}
          >
            <p className="eyebrow" style={{ margin: '0 0 0.5rem', color: '#451B27' }}>
              Parivaar Ledger
            </p>
            <h3
              className="font-display"
              style={{ margin: '0 0 1.75rem', fontSize: '1.75rem', fontWeight: 400, color: '#2C1119' }}
            >
              Notes of Blessing
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {blessings.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '1.25rem 0',
                    borderTop: '1px solid rgba(69, 27, 39, 0.16)',
                  }}
                >
                  <p
                    className="font-editorial"
                    style={{
                      margin: '0 0 0.55rem',
                      fontSize: '1.15rem',
                      fontStyle: 'italic',
                      lineHeight: 1.55,
                      color: '#2C1119',
                    }}
                  >
                    &ldquo;{item.note}&rdquo;
                  </p>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: '#5C3A43',
                      fontWeight: 600,
                    }}
                  >
                    {item.name} · {item.city}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
