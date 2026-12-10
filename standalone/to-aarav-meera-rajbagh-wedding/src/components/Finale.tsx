import { useEffect, useRef, useState } from 'react';
import { wedding } from '../config/wedding';
import { buildWhatsAppUrl } from '../lib/utils';
import type { AppFx } from '../App';
import { sparkleSound } from '../hooks/useAmbientAudio';

type LocalWish = { id: string; name: string; message: string; at: number };

const WISH_KEY = 'ar-wedding-wishes';

function loadLocalWishes(): LocalWish[] {
  try {
    const raw = localStorage.getItem(WISH_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(-12) : [];
  } catch { return []; }
}
function saveLocalWish(w: LocalWish) {
  try {
    const all = loadLocalWishes();
    all.push(w);
    localStorage.setItem(WISH_KEY, JSON.stringify(all.slice(-20)));
  } catch { /* ignore */ }
}

function hasWishBackend(): boolean {
  return Boolean(wedding.supabase.url && wedding.supabase.anonKey) ||
    Boolean(wedding.firebase.apiKey && wedding.firebase.projectId && wedding.firebase.appId);
}

async function postWishToSupabase(name: string, message: string) {
  const { url, anonKey, table } = wedding.supabase;
  const endpoint = `${url.replace(/\/$/, '')}/rest/v1/${table}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ name, message, created_at: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error('Could not save wish');
}

export default function Finale({ fx, guest }: { fx: AppFx; guest: string }) {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(false);
  const [name, setName] = useState(guest === wedding.copy.guestDefault ? '' : guest);
  const [message, setMessage] = useState('');
  const [released, setReleased] = useState<LocalWish[]>(() => loadLocalWishes());
  const [status, setStatus] = useState<string>('');
  const [sending, setSending] = useState(false);
  const [taps, setTaps] = useState(0);
  const [egg, setEgg] = useState(false);
  const backend = hasWishBackend();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) fx.setMode('night'); });
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [fx]);

  const lightDiya = () => {
    if (lit) return;
    setLit(true);
    sparkleSound();
    try { navigator.vibrate?.(20); } catch {}
    const r = ref.current?.getBoundingClientRect();
    if (r) fx.burst(r.left + r.width * 0.5, r.top + r.height * 0.45, 'gold');
  };

  const releaseLantern = async () => {
    const cleanName = name.trim().replace(/\s+/g, ' ').slice(0, 40);
    const cleanMsg = message.trim().replace(/\s+/g, ' ').slice(0, 180);
    if (!cleanName) { setStatus('Please write your name.'); return; }
    if (!cleanMsg) { setStatus('Please write a short wish.'); return; }
    if (cleanMsg.length < 3) { setStatus('Your wish is a little too short.'); return; }

    setSending(true);
    setStatus('');

    const wish: LocalWish = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name: cleanName, message: cleanMsg, at: Date.now() };
    // Always keep a local copy and animate a lantern.
    saveLocalWish(wish);
    setReleased((prev) => [...prev.slice(-11), wish]);
    setMessage('');
    sparkleSound();
    try { navigator.vibrate?.([15, 30, 15]); } catch {}
    const r = ref.current?.getBoundingClientRect();
    if (r) {
      fx.burst(r.left + r.width * 0.5, r.top + r.height * 0.55, 'lantern');
      fx.burst(r.left + r.width * 0.5, r.top + r.height * 0.6, 'gold');
    }

    if (backend && wedding.supabase.url && wedding.supabase.anonKey) {
      try {
        await postWishToSupabase(cleanName, cleanMsg);
        setStatus('Your wish was released and saved.');
      } catch {
        setStatus('Your lantern was released here. (Could not reach the shared wish board.)');
      }
    } else {
      setStatus('Your lantern was released here. To share it with the couple, use WhatsApp below.');
    }
    setSending(false);
  };

  const wishWhatsAppHref = buildWhatsAppUrl(
    `Namaste ${wedding.couple.groomShort} & ${wedding.couple.brideShort}!\n\n${name.trim() ? `I am ${name.trim()}. ` : ''}My wish for you:\n"${message.trim() || 'Wishing you a lifetime of love, laughter, and togetherness.'}"\n\nWith love,\n${name.trim() || guest}`,
    wedding.rsvpPhone
  );

  const onMonogramTap = () => {
    const next = taps + 1;
    setTaps(next);
    if (next >= 5 && !egg) {
      setEgg(true);
      setStatus('You found the little secret! Fireworks for the couple!');
      const r = ref.current?.getBoundingClientRect();
      const cx = r ? r.left + r.width / 2 : window.innerWidth / 2;
      const cy = r ? r.top + r.height * 0.3 : window.innerHeight * 0.3;
      [0, -140, 140, -70, 70].forEach((dx, i) => {
        setTimeout(() => fx.burst(cx + dx, cy + (i % 2) * 40 - 20, 'firework'), i * 220);
      });
      try { navigator.vibrate?.([20, 40, 20, 40, 60]); } catch {}
    }
  };

  const skyTap = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, textarea, .wish-card, .lantern-note')) return;
    fx.burst(e.clientX, e.clientY, 'firework');
    fx.burst(e.clientX, e.clientY, 'gold');
  };

  return (
    <section ref={ref} className="section finale-scene" id="scene-finale" aria-label="Finale and wishes" onClick={skyTap}>
      <div className="finale-bg" aria-hidden="true">
        <img src={wedding.images.nightSky} alt="" loading="lazy" />
        <div className="finale-bg-overlay" />
      </div>
      <div className="container finale-layout">
        <span className="kicker">A sky full of blessings</span>
        <h2 className="section-title">Light a <span className="script">diya,</span> leave a wish</h2>
        <p className="section-lead" style={{ color: '#E9E2D2' }}>
          As the evening settles over {wedding.venue.city}, light a little flame for {wedding.couple.groomShort} and {wedding.couple.brideShort}, and send your wish into the night sky.
        </p>
        <p className="tap-sky-hint" aria-hidden="true">Tap the night sky to launch fireworks ✨</p>

        <div className="finale-grid">
          <div className="diya-card">
            <div className={`diya-visual ${lit ? 'lit' : ''}`}>
              <div className="diya-glow" aria-hidden="true" />
              <button className="diya-btn" onClick={lightDiya} aria-pressed={lit} aria-label={lit ? 'Diya is lit' : 'Light the diya'}>
                <svg viewBox="0 0 200 200" width="220" height="220" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <radialGradient id="flameG" cx="50%" cy="35%" r="60%">
                      <stop offset="0%" stopColor="#FFF7C2" />
                      <stop offset="40%" stopColor="#FFCC5A" />
                      <stop offset="100%" stopColor="#FF7A2A" />
                    </radialGradient>
                    <radialGradient id="diyaG" cx="40%" cy="25%" r="80%">
                      <stop offset="0%" stopColor="#E8C96A" />
                      <stop offset="100%" stopColor="#8A5A1A" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="100" cy="150" rx="78" ry="18" fill="rgba(0,0,0,0.25)" />
                  <path d="M35 118 C40 155 70 170 100 170 C130 170 160 155 165 118 Z" fill="url(#diyaG)" stroke="#F0D98A" strokeWidth="2" />
                  <ellipse cx="100" cy="118" rx="65" ry="14" fill="#B07A2A" stroke="#F0D98A" strokeWidth="2" />
                  <ellipse cx="100" cy="116" rx="56" ry="10" fill="#7A4A18" />
                  {lit && (
                    <g className="flame-group">
                      <path d="M100 40 C112 62 126 78 126 98 C126 118 114 128 100 128 C86 128 74 118 74 98 C74 78 88 62 100 40 Z" fill="url(#flameG)" />
                      <path d="M100 62 C108 76 116 88 116 100 C116 114 109 120 100 120 C91 120 84 114 84 100 C84 88 92 76 100 62 Z" fill="#FFF3A8" />
                      <ellipse cx="100" cy="118" rx="18" ry="5" fill="#FFD86A" opacity="0.8" />
                    </g>
                  )}
                  {!lit && <path d="M100 78 L100 118" stroke="#6A4A30" strokeWidth="3" strokeLinecap="round" />}
                </svg>
              </button>
            </div>
            <p className="diya-label">{lit ? 'The diya is glowing for the couple' : 'Tap the diya to light it'}</p>
          </div>

          <div className="wish-card">
            <h3 className="wish-title">{wedding.copy.wishTitle}</h3>
            <p className="wish-sub">
              {backend
                ? 'Write a wish and release a lantern. Shared wishes are saved to the configured wish board.'
                : 'Write a wish and release a lantern. No shared wish board is configured, so use WhatsApp to send it to the couple.'}
            </p>
            <label className="field-label" htmlFor="wish-name">Your name</label>
            <input
              id="wish-name"
              className="wish-input"
              type="text"
              maxLength={40}
              placeholder={wedding.copy.wishNamePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
            <label className="field-label" htmlFor="wish-message">Your wish</label>
            <textarea
              id="wish-message"
              className="wish-input wish-textarea"
              maxLength={180}
              placeholder={wedding.copy.wishPlaceholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
            />
            <div className="wish-actions">
              <button className="btn btn-primary" onClick={releaseLantern} disabled={sending}>
                {sending ? 'Releasing...' : wedding.copy.wishSend}
              </button>
              <a className="btn btn-outline" href={wishWhatsAppHref} target="_blank" rel="noopener noreferrer">
                {wedding.copy.wishWhatsapp}
              </a>
            </div>
            <p className="wish-status" aria-live="polite">{status}</p>
            <p className="wish-note">Wishes are kept respectful. Please avoid sharing personal phone numbers or sensitive details.</p>
          </div>
        </div>

        {released.length > 0 && (
          <div className="lantern-wall" aria-label="Your released lanterns">
            <p className="lantern-wall-title">Your lanterns in the sky</p>
            <div className="lantern-list">
              {released.slice(-6).reverse().map((w) => (
                <div className="lantern-note" key={w.id}>
                  <p className="lantern-note-msg">“{w.message}”</p>
                  <p className="lantern-note-name">— {w.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="thankyou">
          <button className="monogram-egg" onClick={onMonogramTap} aria-label="Couple monogram">
            <span>{wedding.couple.groomShort.charAt(0)} &amp; {wedding.couple.brideShort.charAt(0)}</span>
          </button>
          <p className="thankyou-names">{wedding.couple.groom} &amp; {wedding.couple.bride}</p>
          <p className="thankyou-date">{wedding.displayDate} • {wedding.venue.full}</p>
          <p className="thankyou-msg">{wedding.copy.finaleThanks}</p>
          <p className="thankyou-from">With love, {wedding.family.invitationFrom}</p>
          {egg && <p className="egg-note" aria-live="polite">✨ You found the hidden fireworks! ✨</p>}
        </div>

        <footer className="site-footer">
          <p className="footer-brand">{wedding.footer}</p>
        </footer>
      </div>
    </section>
  );
}
