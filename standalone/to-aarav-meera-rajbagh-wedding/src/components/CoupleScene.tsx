import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { wedding } from '../config/wedding';
import type { AppFx } from '../App';
import { sparkleSound } from '../hooks/useAmbientAudio';

function splitChars(text: string) {
  return Array.from(text);
}

const quotes = [
  'Two souls, one beautiful journey.',
  'A promise written in love and laughter.',
  'Where tradition meets forever.',
  'A royal beginning to a lifetime together.',
];

export default function CoupleScene({ fx }: { fx: AppFx }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [blessings, setBlessings] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setQuoteIndex((i) => (i + 1) % quotes.length), 2800);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // parallax for arch (pointer fallback). Gyroscope tilt is enabled after a tap (permission-safe).
  useEffect(() => {
    if (fx.reduced) return;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      setOffset({ x, y });
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [fx.reduced]);

  useEffect(() => {
    if (fx.reduced) return;
    let enabled = false;
    const handler = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const x = Math.max(-18, Math.min(18, e.gamma / 2));
      const y = Math.max(-12, Math.min(12, (e.beta - 45) / 3));
      setOffset({ x, y });
    };
    const enable = async () => {
      if (enabled) return;
      try {
        const anyDoe = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
        if (typeof anyDoe.requestPermission === 'function') {
          const res = await anyDoe.requestPermission();
          if (res !== 'granted') return;
        }
        window.addEventListener('deviceorientation', handler);
        enabled = true;
      } catch {
        // fallback to pointer parallax
      }
    };
    const onFirstTap = () => { enable(); window.removeEventListener('click', onFirstTap); };
    window.addEventListener('click', onFirstTap);
    return () => { window.removeEventListener('click', onFirstTap); window.removeEventListener('deviceorientation', handler); };
  }, [fx.reduced]);

  // scroll-driven gentle parallax
  useEffect(() => {
    if (fx.reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const p = (window.innerHeight / 2 - (r.top + r.height / 2)) / window.innerHeight;
        setOffset((o) => ({ x: o.x * 0.7, y: p * -18 }));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [fx.reduced]);

  const groomChars = useMemo(() => splitChars(wedding.couple.groomShort), []);
  const brideChars = useMemo(() => splitChars(wedding.couple.brideShort), []);

  const shower = (e: React.MouseEvent<HTMLElement>) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    fx.burst(x, y, 'petal');
    fx.burst(x, y, 'gold');
    setBlessings((b) => b + 1);
    try { navigator.vibrate?.(12); } catch {}
  };

  const nameDelayBase = 0;

  return (
    <section ref={ref} className="section couple-scene" id="scene-couple" onClick={shower} aria-label="The couple">
      <div
        className="couple-bg-arch"
        aria-hidden="true"
        style={{ transform: `translateX(-50%) translate(${offset.x * 0.3}px, ${offset.y * 0.4}px)` }}
      />
      <div className="container couple-layout">
        <div className="couple-text">
          <span className="kicker">{wedding.copy.coupleKicker}</span>
          <div className="ornament" aria-hidden="true">
            <img src={wedding.images.lotusDivider} alt="" />
          </div>

          <p className="envelope-auspicious" style={{ marginBottom: 8, color: '#F0DCA8' }}>{wedding.auspicious}</p>

          <h2 className={`couple-names ${visible ? 'reveal' : ''}`} aria-label={`${wedding.couple.groom} and ${wedding.couple.bride}`}>
            <span className="name-line">
              {groomChars.map((ch, i) => (
                <span className="char" key={`g${i}`} style={{ transitionDelay: `${nameDelayBase + i * 0.045}s` }}>
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </span>
            <span className="amp" style={{ opacity: visible ? 1 : 0, transition: 'opacity .8s ease .6s' }}>&amp;</span>
            <span className="name-line">
              {brideChars.map((ch, i) => (
                <span className="char" key={`b${i}`} style={{ transitionDelay: `${0.35 + i * 0.045}s` }}>
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </span>
          </h2>

          <p className="couple-invite-line" style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(16px)', transition: 'all .7s ease .35s' }}>
            Together with their families, <em>{wedding.couple.groom}</em> and <em>{wedding.couple.bride}</em> invite you to celebrate their wedding.
          </p>
          <p className="couple-invite-line" style={{ marginTop: 14, fontSize: 'clamp(17px,4.2vw,24px)', color: '#ECDDBF', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(16px)', transition: 'all .7s ease .5s' }}>
            {wedding.blessingsLine}
          </p>

          <div className="tap-bless" aria-hidden="true">
            <span className="dot" />
            <span>{wedding.copy.coupleTap}</span>
          </div>

          <div className="dynamic-row">
            <div className="blessing-counter" aria-live="polite">
              <span className="blessing-count">{blessings}</span>
              <span className="blessing-label">blessings showered</span>
            </div>
            <p className="rotating-quote" key={quoteIndex}>{quotes[quoteIndex]}</p>
          </div>

          <GarlandJoin onComplete={(x, y) => { fx.burst(x, y, 'petal'); fx.burst(x, y, 'gold'); sparkleSound(); }} reduced={fx.reduced} />
        </div>

        <div className="couple-photo-frame" style={{ transform: fx.reduced ? 'none' : `translate(${offset.x * -0.25}px, ${offset.y * -0.15}px)` }}>
          <div className="frame-inner">
            <img src={wedding.images.jasmineLamp} alt="Brass lamp and jasmine flowers, a warm wedding welcome" loading="lazy" />
            <div className="frame-overlay" />
            <div className="shimmer-sweep" aria-hidden="true" />
            <div className="frame-caption">
              <div className="names">{wedding.couple.groomShort} <span style={{ fontFamily: 'var(--serif)', fontSize: '0.7em' }}>&amp;</span> {wedding.couple.brideShort}</div>
              <div className="place">{wedding.displayDate} • {wedding.venue.city}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GarlandJoin({ onComplete, reduced }: { onComplete: (x: number, y: number) => void; reduced: boolean }) {
  const [joined, setJoined] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const rightX = useMotionValue(0);
  const progress = useTransform([x, rightX], ([lx, rx]: number[]) => {
    const total = 120 - (lx as number) + (rx as number); // how much they've moved toward center
    return Math.min(1, Math.max(0, total / 120));
  });
  const glowOpacity = useTransform(progress, [0, 0.7, 1], [0.1, 0.4, 1]);

  const checkJoin = () => {
    if (joined) return;
    const lx = x.get();
    const rx = rightX.get();
    if (lx > 55 && rx < -55) {
      setJoined(true);
      const r = boxRef.current?.getBoundingClientRect();
      if (r) onComplete(r.left + r.width / 2, r.top + r.height / 2);
      try { navigator.vibrate?.([15, 30, 25]); } catch {}
    }
  };

  return (
    <div ref={boxRef} className="garland-ritual" aria-label="Varmala ritual interaction">
      <p className="garland-title">Join the garlands</p>
      <p className="garland-sub">Drag the two garlands together to complete the varmala moment.</p>
      <div className="garland-stage">
        <div className="garland-side left">
          <div className="silhouette" aria-hidden="true">
            <svg viewBox="0 0 120 180" width="100" height="150"><path d="M60 20c12 0 22 10 22 24s-10 26-22 26-22-12-22-26 10-24 22-24zm-28 58c10-6 20-8 28-8s18 2 28 8l18 28v52H14v-52z" fill="rgba(246,227,168,0.18)" stroke="rgba(246,227,168,0.45)" strokeWidth="1.5"/></svg>
          </div>
        </div>

        <motion.div className="garland-glow" style={{ opacity: joined ? 1 : glowOpacity }} aria-hidden="true">
          {joined ? '✦ United in love ✦' : '✦'}
        </motion.div>

        <div className="garland-side right">
          <div className="silhouette" aria-hidden="true">
            <svg viewBox="0 0 120 180" width="100" height="150"><path d="M60 20c12 0 22 10 22 24s-10 26-22 26-22-12-22-26 10-24 22-24zm-28 58c10-6 20-8 28-8s18 2 28 8l18 28v52H14v-52z" fill="rgba(246,227,168,0.18)" stroke="rgba(246,227,168,0.45)" strokeWidth="1.5"/></svg>
          </div>
        </div>

        {!reduced ? (
          <>
            <motion.button
              className="garland garland-left"
              drag="x"
              dragConstraints={{ left: 0, right: 90 }}
              dragElastic={0.05}
              style={{ x }}
              onDragEnd={checkJoin}
              aria-label="Drag left garland to the right"
              whileTap={{ scale: 1.04 }}
            >
              <span className="garland-flowers" aria-hidden="true">❀❀❀</span>
              <span className="garland-label">Groom</span>
            </motion.button>
            <motion.button
              className="garland garland-right"
              drag="x"
              dragConstraints={{ left: -90, right: 0 }}
              dragElastic={0.05}
              style={{ x: rightX }}
              onDragEnd={checkJoin}
              aria-label="Drag right garland to the left"
              whileTap={{ scale: 1.04 }}
            >
              <span className="garland-flowers" aria-hidden="true">❀❀❀</span>
              <span className="garland-label">Bride</span>
            </motion.button>
          </>
        ) : (
          <button className="btn btn-outline btn-small garland-fallback" onClick={() => { if (!joined) { setJoined(true); const r = boxRef.current?.getBoundingClientRect(); if (r) onComplete(r.left + r.width/2, r.top + r.height/2); } }}>
            {joined ? 'Garlands joined' : 'Tap to join garlands'}
          </button>
        )}
      </div>
      {joined && <p className="garland-done">The garlands are joined — a beautiful beginning.</p>}
    </div>
  );
}
