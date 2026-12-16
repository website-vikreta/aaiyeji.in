import { useMemo, useState } from 'react';
import { wedding } from '../config/wedding';
import { buildWhatsAppUrl } from '../lib/utils';
import type { AppFx } from '../App';

const responses = [
  { id: 'joyfully', label: 'Joyfully coming', emoji: '🎉' },
  { id: 'family', label: 'Coming with family', emoji: '👨‍👩‍👧' },
  { id: 'maybe', label: 'Will confirm soon', emoji: '💌' },
  { id: 'blessings', label: 'Sending blessings', emoji: '🙏' },
] as const;

export default function VenueRsvp({ fx, guest }: { fx: AppFx; guest: string }) {
  const [response, setResponse] = useState<(typeof responses)[number]['id']>('joyfully');
  const [count, setCount] = useState(2);
  const [note, setNote] = useState('');

  const selected = responses.find((r) => r.id === response)!;
  const rsvpMessage = useMemo(() => {
    const lines = [
      `Namaste! I am ${guest}.`,
      '',
      `RSVP for ${wedding.couple.groom} & ${wedding.couple.bride}: ${selected.label}.`,
      response === 'blessings' ? 'I may not be able to attend, but I am sending my love and blessings.' : `Number of guests: ${count}.`,
      note.trim() ? `Message: ${note.trim()}` : '',
      '',
      `Venue: ${wedding.venue.full}`,
      `Date: ${wedding.displayDate}`,
    ].filter(Boolean);
    return lines.join('\n');
  }, [guest, selected, response, count, note]);

  const shareMessage = `You are warmly invited to the wedding of ${wedding.couple.groom} & ${wedding.couple.bride}.\n\n${wedding.displayDate}\n${wedding.venue.full}\n\nOpen the invitation: ${wedding.shareUrl}`;
  const rsvpHref = buildWhatsAppUrl(rsvpMessage, wedding.rsvpPhone);
  const shareHref = buildWhatsAppUrl(shareMessage);

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(wedding.shareUrl); alert('Invitation link copied.'); }
    catch { window.prompt('Copy this invitation link:', wedding.shareUrl); }
  };

  return (
    <section className="section venue-scene" id="scene-venue" aria-label="Venue and RSVP">
      <div className="container venue-layout">
        <div className="venue-copy">
          <span className="kicker">{wedding.copy.venueKicker}</span>
          <h2 className="section-title">Gather at <span className="script">{wedding.venue.name.split(' ')[0]}</span> {wedding.venue.name.split(' ').slice(1).join(' ')}</h2>
          <p className="section-lead" style={{ color: '#F2E4CA' }}>
            All celebrations will be held at <strong style={{ color: '#F8E7BE' }}>{wedding.venue.full}</strong>. Come for the rituals, stay for the warmth, food, and memories.
          </p>

          <div className="venue-address-card">
            <div className="venue-address-label">Venue</div>
            <div className="venue-address-main">{wedding.venue.name}</div>
            <div className="venue-address-city">{wedding.venue.addressLine.replace(wedding.venue.name + ',', '').trim() || wedding.venue.city}</div>
            <div className="venue-address-note">{wedding.venue.addressLine}</div>
          </div>

          <div className="rsvp-block">
            <h3 className="rsvp-title">{wedding.copy.rsvpTitle}</h3>
            <p className="rsvp-note">Choose your response, personalize your message, and send it on WhatsApp in one tap.</p>

            <div className="rsvp-choices" aria-label="RSVP response">
              {responses.map((r) => (
                <button
                  key={r.id}
                  className={`choice-chip ${response === r.id ? 'active' : ''}`}
                  onClick={() => { setResponse(r.id); fx.burst(window.innerWidth * 0.3, window.innerHeight * 0.7, 'gold'); }}
                  aria-pressed={response === r.id}
                >
                  <span aria-hidden="true">{r.emoji}</span> {r.label}
                </button>
              ))}
            </div>

            {response !== 'blessings' && (
              <div className="guest-count">
                <span className="guest-count-label">Number of guests</span>
                <div className="guest-count-controls">
                  <button className="count-btn" onClick={() => setCount((c) => Math.max(1, c - 1))} aria-label="Decrease guest count">−</button>
                  <span className="count-value" aria-live="polite">{count}</span>
                  <button className="count-btn" onClick={() => setCount((c) => Math.min(12, c + 1))} aria-label="Increase guest count">+</button>
                </div>
              </div>
            )}

            <label className="field-label" htmlFor="rsvp-note" style={{ marginTop: 14 }}>A personal note (optional)</label>
            <textarea id="rsvp-note" className="wish-input rsvp-note-input" rows={3} maxLength={180} placeholder="Add a sweet message for the couple..." value={note} onChange={(e) => setNote(e.target.value)} />

            <div className="venue-actions">
              <a className="btn btn-primary" href={rsvpHref} target="_blank" rel="noopener noreferrer" onClick={() => fx.burst(window.innerWidth/2, window.innerHeight*0.7, 'gold')}>
                {wedding.copy.rsvpSend}
              </a>
              <a className="btn btn-outline" href={shareHref} target="_blank" rel="noopener noreferrer">
                {wedding.copy.rsvpShare}
              </a>
            </div>
            <div className="venue-actions secondary">
              <a className="btn btn-outline btn-small" href={wedding.mapsUrl} target="_blank" rel="noopener noreferrer">{wedding.copy.map}</a>
              <button className="btn btn-outline btn-small" onClick={copyLink}>Copy invitation link</button>
            </div>
            <p className="rsvp-placeholder-note">Note for host: set <code>rsvpPhone</code> and <code>shareUrl</code> in <code>src/config/wedding.ts</code> before sharing.</p>
          </div>
        </div>

        <div className="venue-map-card" aria-label="Illustrated map to venue">
          <div className="map-illustration">
            <svg viewBox="0 0 600 720" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`Illustrated map showing ${wedding.venue.full}`}>
              <defs>
                <linearGradient id="mapBg2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F8F0DF" />
                  <stop offset="100%" stopColor="#EBDDC5" />
                </linearGradient>
                <pattern id="mapGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#D8C9A8" strokeWidth="0.8" />
                </pattern>
                <filter id="softShadow" x="-5%" y="-5%" width="115%" height="120%">
                  <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#5a3a20" floodOpacity="0.18" />
                </filter>
              </defs>
              <rect width="600" height="720" fill="url(#mapBg2)" />
              <rect width="600" height="720" fill="url(#mapGrid)" opacity="0.55" />
              <ellipse cx="110" cy="120" rx="90" ry="60" fill="#DCE8CF" opacity="0.8" />
              <ellipse cx="500" cy="590" rx="110" ry="70" fill="#DCE8CF" opacity="0.8" />
              <g stroke="#F4E8C8" strokeWidth="44" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M -10 300 L 260 300 L 300 260 L 420 260 L 470 300 L 620 300" />
                <path d="M 300 740 L 300 520 L 360 460 L 360 260" />
                <path d="M 120 740 L 120 520 L 260 420 L 260 300" />
              </g>
              <g stroke="#C9B68A" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M -10 300 L 260 300 L 300 260 L 420 260 L 470 300 L 620 300" />
                <path d="M 300 740 L 300 520 L 360 460 L 360 260" />
                <path d="M 120 740 L 120 520 L 260 420 L 260 300" />
              </g>
              <g stroke="#F8F2DD" strokeWidth="2" fill="none" strokeDasharray="10 8" opacity="0.9">
                <path d="M -10 300 L 260 300 L 300 260 L 420 260 L 470 300 L 620 300" />
                <path d="M 300 740 L 300 520 L 360 460 L 360 260" />
                <path d="M 120 740 L 120 520 L 260 420 L 260 300" />
              </g>
              <path d="M 520 -10 C 500 120, 560 200, 530 340 C 500 470, 560 560, 540 740" fill="none" stroke="#B9D7E5" strokeWidth="18" opacity="0.7" />
              <g fontFamily="'Cormorant Garamond', Georgia, serif" fill="#7A5A3A">
                <text x="70" y="286" fontSize="18" fontWeight="700">Main Road</text>
                <text x="318" y="640" fontSize="18" fontWeight="700" transform="rotate(-90 318 640)">City Approach</text>
                <text x="500" y="110" fontSize="16" fontStyle="italic">{wedding.venue.city}</text>
              </g>
              <g filter="url(#softShadow)">
                <path d="M300 170 C250 170 214 206 214 252 C214 314 300 390 300 390 C300 390 386 314 386 252 C386 206 350 170 300 170 Z" fill="#8B1E2D" />
                <circle cx="300" cy="252" r="52" fill="#FBF4E8" />
                <circle cx="300" cy="252" r="46" fill="none" stroke="#C8A24A" strokeWidth="2" />
              </g>
              <g fontFamily="'Cormorant Garamond', Georgia, serif" textAnchor="middle">
                <text x="300" y="246" fontSize="15" fill="#8B1E2D" fontWeight="700">{wedding.venue.name.split(' ').slice(0,2).join(' ').toUpperCase()}</text>
                <text x="300" y="268" fontSize="15" fill="#8B1E2D" fontWeight="700">{wedding.venue.name.split(' ').slice(2).join(' ').toUpperCase() || wedding.venue.city.toUpperCase()}</text>
              </g>
              <g filter="url(#softShadow)">
                <rect x="120" y="430" width="360" height="170" rx="14" fill="#FFF9EF" stroke="#D6C49A" />
                <rect x="130" y="440" width="340" height="150" rx="10" fill="none" stroke="#D6C49A" strokeWidth="0.8" />
              </g>
              <g fontFamily="'Cormorant Garamond', Georgia, serif" textAnchor="middle" fill="#5A1A1E">
                <text x="300" y="472" fontSize="15" letterSpacing="4" fill="#A06A1A" fontWeight="700">THE VENUE</text>
                <text x="300" y="512" fontSize="38" fontWeight="700">{wedding.venue.name}</text>
                <text x="300" y="545" fontSize="24" fill="#6A3A2E">{wedding.venue.addressLine.replace(wedding.venue.name + ',', '').trim()}</text>
                <text x="300" y="575" fontSize="16" fill="#7A5A4A">Tap the button below for directions</text>
              </g>
              <g transform="translate(530,90)">
                <circle r="28" fill="#FFF9EF" stroke="#C8A24A" strokeWidth="1.5" />
                <path d="M0 -18 L5 0 L0 -4 L-5 0 Z" fill="#8B1E2D" />
                <path d="M0 18 L5 0 L0 4 L-5 0 Z" fill="#D8C9A8" />
                <text x="0" y="-32" textAnchor="middle" fontSize="14" fontFamily="Georgia,serif" fill="#7A5A3A" fontWeight="700">N</text>
              </g>
            </svg>
          </div>
          <a className="map-open-btn" href={wedding.mapsUrl} target="_blank" rel="noopener noreferrer">
            <span className="map-open-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>
            </span>
            <span>
              <strong>{wedding.copy.map}</strong>
              <small>{wedding.venue.full}</small>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
