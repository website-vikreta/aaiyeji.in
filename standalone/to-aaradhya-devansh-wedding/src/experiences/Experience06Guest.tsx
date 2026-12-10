import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, CalendarCheck, Check, QrCode, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { RoyalCrest } from '../components/RoyalCrest';

interface RsvpRecord {
  guestName: string;
  email: string;
  partySize: number;
  events: string[];
  dietary: string;
  note: string;
  passCode: string;
  confirmedAt: string;
}

const STORAGE_KEY = 'royal_affair_v4_rsvp';

function useCountdown(targetISO: string) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetISO]);

  return timeLeft;
}

interface Experience06GuestProps {
  preselectedEventId?: string | null;
}

export function Experience06Guest({ preselectedEventId }: Experience06GuestProps) {
  const countdown = useCountdown(weddingConfig.weddingDateISO);
  const [activeTab, setActiveTab] = useState<'rsvp' | 'schedule' | 'updates'>('rsvp');

  const [savedRsvp, setSavedRsvp] = useState<RsvpRecord | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RsvpRecord) : null;
    } catch {
      return null;
    }
  });

  const [guestName, setGuestName] = useState(savedRsvp?.guestName ?? '');
  const [email, setEmail] = useState(savedRsvp?.email ?? '');
  const [partySize, setPartySize] = useState(savedRsvp?.partySize ?? 2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    savedRsvp?.events ?? weddingConfig.celebrations.map((c) => c.id)
  );
  const [dietary, setDietary] = useState(savedRsvp?.dietary ?? 'No Restrictions');
  const [note, setNote] = useState(savedRsvp?.note ?? '');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (preselectedEventId) {
      setActiveTab('rsvp');
      setSelectedEvents((prev) =>
        prev.includes(preselectedEventId) ? prev : [...prev, preselectedEventId]
      );
    }
  }, [preselectedEventId]);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError('Please enter your full name for the Royal Guest Pass.');
      return;
    }
    if (selectedEvents.length === 0) {
      setFormError('Please select at least one ceremony you plan to attend.');
      return;
    }
    setFormError('');

    const initials = guestName
      .trim()
      .split(/\s+/)
      .map((n) => n[0]?.toUpperCase() ?? '')
      .join('')
      .slice(0, 3);
    const code = `RA-${initials || 'VIP'}-${Math.floor(1000 + Math.random() * 9000)}`;

    const record: RsvpRecord = {
      guestName: guestName.trim(),
      email: email.trim(),
      partySize,
      events: selectedEvents,
      dietary,
      note: note.trim(),
      passCode: savedRsvp?.passCode ?? code,
      confirmedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // ignore storage errors
    }
    setSavedRsvp(record);
  };

  return (
    <section
      id="guest"
      style={{
        position: 'relative',
        padding: 'clamp(5.5rem, 11vw, 9.5rem) 0',
        background:
          'linear-gradient(180deg, #070B0E 0%, #08151B 50%, #070B0E 100%)',
        borderTop: '1px solid rgba(212,175,55,0.12)',
        overflow: 'hidden',
      }}
    >
      <div className="royal-container">
        {/* Heading + Personalised Guest Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <p
            className="font-sans"
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.28em',
              color: '#C8A96A',
              textTransform: 'uppercase',
              marginBottom: '0.85rem',
            }}
          >
            V · RSVP &amp; Guest Concierge
          </p>
          <h2
            className="font-editorial"
            style={{
              fontSize: 'clamp(2.2rem, 4.8vw, 3.8rem)',
              fontWeight: 400,
              color: '#F5EFE6',
              lineHeight: 1.08,
              marginBottom: '1rem',
            }}
          >
            {savedRsvp
              ? `Welcome Back to the Palace, ${savedRsvp.guestName.split(' ')[0]}`
              : 'Your Royal Concierge & Invitation Pass'}
          </h2>
          <p
            className="font-editorial"
            style={{
              fontSize: '1.15rem',
              fontStyle: 'italic',
              color: '#B8AE9F',
              maxWidth: 620,
              margin: '0 auto',
            }}
          >
            Confirm your attendance to receive your personalised Digital Invitation Pass, explore the
            full schedule, and stay informed throughout the wedding season.
          </p>
        </motion.div>

        {/* Live Wedding Countdown */}
        <div
          className="luxury-panel countdown-grid"
          style={{
            padding: 'clamp(1.25rem, 3vw, 2rem)',
            marginBottom: '2.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '1rem',
            textAlign: 'center',
          }}
        >
          {[
            { label: 'Days', value: countdown.days },
            { label: 'Hours', value: countdown.hours },
            { label: 'Minutes', value: countdown.minutes },
            { label: 'Seconds', value: countdown.seconds },
          ].map((item) => (
            <div key={item.label} style={{ padding: '0.4rem 0' }}>
              <div
                className="font-display gold-gradient-text"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  fontWeight: 500,
                  lineHeight: 1,
                  marginBottom: '0.45rem',
                }}
              >
                {String(item.value).padStart(2, '0')}
              </div>
              <div
                className="font-sans"
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  color: '#9F9383',
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Guest Experience Sections"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.75rem',
            marginBottom: '2.25rem',
          }}
        >
          {[
            { id: 'rsvp' as const, label: 'RSVP & Digital Pass', icon: CalendarCheck },
            { id: 'schedule' as const, label: 'Schedule & Dress Code', icon: Sparkles },
            { id: 'updates' as const, label: 'Wedding Updates', icon: Bell },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="font-display"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.85rem 1.45rem',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  background: active
                    ? 'linear-gradient(135deg, #F3DC97 0%, #D4AF37 100%)'
                    : 'rgba(18,11,13,0.75)',
                  color: active ? '#120B0D' : '#DFD5C5',
                  border: active
                    ? '1px solid #F3DC97'
                    : '1px solid rgba(212,175,55,0.25)',
                  transition: 'all 0.3s ease',
                }}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: RSVP & Digital Pass */}
        {activeTab === 'rsvp' && (
          <div className="guest-split">
            {/* RSVP Form */}
            <form
              onSubmit={handleSubmit}
              className="luxury-panel"
              style={{ padding: 'clamp(1.5rem, 3.5vw, 2.5rem)' }}
            >
              <h3
                className="font-editorial"
                style={{ fontSize: '1.85rem', color: '#F5EFE6', marginBottom: '0.35rem' }}
              >
                Confirm Your Presence
              </h3>
              <p className="font-sans" style={{ fontSize: '0.85rem', color: '#9F9383', marginBottom: '1.5rem' }}>
                Your response issues a personalised Palace Pass stored on this device for quick access.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div>
                  <label
                    htmlFor="guest-name"
                    className="font-display"
                    style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: '0.45rem' }}
                  >
                    Guest Full Name *
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g., Maharani Padmavati"
                    style={inputStyle}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 130px', gap: '1rem' }}>
                  <div>
                    <label
                      htmlFor="guest-email"
                      className="font-display"
                      style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: '0.45rem' }}
                    >
                      Email for Itinerary
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="guest@domain.com"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="party-size"
                      className="font-display"
                      style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: '0.45rem' }}
                    >
                      Guests
                    </label>
                    <select
                      id="party-size"
                      value={partySize}
                      onChange={(e) => setPartySize(Number(e.target.value))}
                      style={inputStyle}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n} style={{ background: '#120B0D' }}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Ceremonies Selection */}
                <div>
                  <span
                    className="font-display"
                    style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: '0.6rem' }}
                  >
                    Ceremonies Attending *
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                    {weddingConfig.celebrations.map((c) => {
                      const checked = selectedEvents.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => toggleEvent(c.id)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            padding: '0.5rem 0.85rem',
                            fontSize: '0.78rem',
                            fontFamily: 'var(--font-sans)',
                            cursor: 'pointer',
                            background: checked
                              ? 'rgba(212,175,55,0.18)'
                              : 'rgba(9,7,8,0.65)',
                            border: checked
                              ? '1px solid #D4AF37'
                              : '1px solid rgba(212,175,55,0.2)',
                            color: checked ? '#F5EFE6' : '#9F9383',
                          }}
                        >
                          {checked && <Check size={13} color="#D4AF37" />}
                          <span>{c.name.replace('The ', '')}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dietary"
                    className="font-display"
                    style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: '0.45rem' }}
                  >
                    Dietary &amp; Hospitality Preference
                  </label>
                  <select
                    id="dietary"
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    style={inputStyle}
                  >
                    {['No Restrictions', 'Pure Vegetarian', 'Jain Cuisine', 'Vegan / Gluten-Free'].map(
                      (opt) => (
                        <option key={opt} value={opt} style={{ background: '#120B0D' }}>
                          {opt}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="guest-note"
                    className="font-display"
                    style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: '0.45rem' }}
                  >
                    Blessing or Concierge Note
                  </label>
                  <textarea
                    id="guest-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Airport transfer arrival time or warm wishes for the couple..."
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>

                {formError && (
                  <p role="alert" style={{ color: '#F29B9B', fontSize: '0.84rem' }}>
                    {formError}
                  </p>
                )}

                <button type="submit" className="btn-gold" style={{ width: '100%' }}>
                  <UserCheck size={16} />
                  <span>{savedRsvp ? 'Update RSVP & Refresh Pass' : 'Confirm RSVP & Generate Royal Pass'}</span>
                </button>
              </div>
            </form>

            {/* Digital Wedding Invitation Pass */}
            <div
              className="royal-border-strong"
              style={{
                background:
                  'linear-gradient(155deg, #1E090E 0%, #0D0809 55%, #16110D 100%)',
                padding: 'clamp(1.75rem, 4vw, 2.75rem)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 28px 80px rgba(0,0,0,0.72)',
              }}
            >
              {/* Inner filigree frame */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 12,
                  border: '1px solid rgba(212,175,55,0.2)',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>
                    <span className="font-display" style={{ fontSize: '0.64rem', letterSpacing: '0.28em', color: '#D4AF37', textTransform: 'uppercase', display: 'block' }}>
                      Digital Invitation Pass
                    </span>
                    <h4 className="font-display" style={{ fontSize: '1.25rem', letterSpacing: '0.12em', color: '#F5EFE6', marginTop: '0.25rem' }}>
                      {weddingConfig.brand.title}
                    </h4>
                  </div>
                  <RoyalCrest initials={weddingConfig.couple.monogramInitials} size={62} animate={false} />
                </div>

                <div
                  style={{
                    borderTop: '1px solid rgba(212,175,55,0.2)',
                    borderBottom: '1px solid rgba(212,175,55,0.2)',
                    padding: '1.25rem 0',
                    marginBottom: '1.25rem',
                  }}
                >
                  <span className="font-sans" style={{ fontSize: '0.66rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#9F9383', display: 'block' }}>
                    Honoured Guest
                  </span>
                  <p className="font-editorial" style={{ fontSize: '1.95rem', color: '#F5EFE6', lineHeight: 1.15, marginTop: '0.25rem' }}>
                    {savedRsvp?.guestName || guestName || 'Awaiting Confirmation'}
                  </p>
                  <p className="font-sans" style={{ fontSize: '0.82rem', color: '#D4AF37', marginTop: '0.4rem' }}>
                    {(savedRsvp?.partySize ?? partySize)} {(savedRsvp?.partySize ?? partySize) === 1 ? 'Royal Admit' : 'Royal Admits'} · {(savedRsvp?.events ?? selectedEvents).length} Ceremonies
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <span className="font-sans" style={{ fontSize: '0.64rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9F9383', display: 'block' }}>
                      Palace Sanctuary
                    </span>
                    <span className="font-sans" style={{ fontSize: '0.84rem', color: '#DFD5C5' }}>
                      {weddingConfig.destination.palaceName}
                    </span>
                  </div>
                  <div>
                    <span className="font-sans" style={{ fontSize: '0.64rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9F9383', display: 'block' }}>
                      Pass Reference
                    </span>
                    <span className="font-display" style={{ fontSize: '0.86rem', letterSpacing: '0.12em', color: '#E5C158' }}>
                      {savedRsvp?.passCode ?? 'PREVIEW-PASS'}
                    </span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px dashed rgba(212,175,55,0.28)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <ShieldCheck size={18} color={savedRsvp ? '#56B881' : '#D4AF37'} />
                  <span className="font-sans" style={{ fontSize: '0.78rem', color: savedRsvp ? '#A7E3BF' : '#B8AE9F' }}>
                    {savedRsvp
                      ? `Confirmed on ${savedRsvp.confirmedAt} · Jetty Boarding Active`
                      : 'Submit RSVP to activate your jetty boarding pass'}
                  </span>
                </div>
                <QrCode size={32} color="#D4AF37" strokeWidth={1.3} />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Full Schedule & Dress Code */}
        {activeTab === 'schedule' && (
          <div className="luxury-panel" style={{ padding: 'clamp(1.5rem, 3.5vw, 2.75rem)' }}>
            <div style={{ marginBottom: '1.75rem' }}>
              <h3 className="font-editorial" style={{ fontSize: '2rem', color: '#F5EFE6' }}>
                {weddingConfig.dressCodeGuide.title} &amp; Timeline
              </h3>
              <p className="font-sans" style={{ fontSize: '0.9rem', color: '#B8AE9F', marginTop: '0.35rem' }}>
                {weddingConfig.dressCodeGuide.note}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {weddingConfig.celebrations.map((c) => (
                <div
                  key={c.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '1rem',
                    padding: '1.25rem',
                    background: 'rgba(9,7,8,0.55)',
                    border: '1px solid rgba(212,175,55,0.18)',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <span className="font-display" style={{ fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37' }}>
                      {c.number} · {c.date}
                    </span>
                    <h4 className="font-editorial" style={{ fontSize: '1.45rem', color: '#F5EFE6' }}>
                      {c.name}
                    </h4>
                  </div>
                  <div>
                    <span className="font-sans" style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#9F9383', display: 'block' }}>
                      Time &amp; Venue
                    </span>
                    <span className="font-sans" style={{ fontSize: '0.86rem', color: '#DFD5C5' }}>
                      {c.time} · {c.venue}
                    </span>
                  </div>
                  <div>
                    <span className="font-sans" style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#9F9383', display: 'block' }}>
                      Dress Code
                    </span>
                    <span className="font-sans" style={{ fontSize: '0.86rem', color: '#E5C158' }}>
                      {c.dressCode}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Wedding Updates */}
        {activeTab === 'updates' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {weddingConfig.updates.map((upd) => (
              <article
                key={upd.id}
                className="luxury-panel"
                style={{ padding: '1.75rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
                  <span className="font-display" style={{ fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase' }}>
                    {upd.tag}
                  </span>
                  <span className="font-sans" style={{ fontSize: '0.72rem', color: '#9F9383' }}>
                    {upd.date}
                  </span>
                </div>
                <h3 className="font-editorial" style={{ fontSize: '1.5rem', color: '#F5EFE6', marginBottom: '0.6rem' }}>
                  {upd.title}
                </h3>
                <p className="font-sans" style={{ fontSize: '0.88rem', color: '#DFD5C5', lineHeight: 1.7 }}>
                  {upd.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .guest-split {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          align-items: stretch;
        }
        @media (min-width: 960px) {
          .guest-split {
            grid-template-columns: 1.15fr 0.85fr;
            gap: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.85rem 1rem',
  background: 'rgba(9,7,8,0.75)',
  border: '1px solid rgba(212,175,55,0.28)',
  color: '#F5EFE6',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.9rem',
};
