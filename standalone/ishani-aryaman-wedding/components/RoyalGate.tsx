'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { copy, STORAGE_KEYS, type Locale } from '@/lib/content';
import { Monogram, OrnamentDivider } from '@/components/Ornaments';

export default function RoyalGate({ locale }: { locale: Locale }) {
  const t = copy[locale].gate;
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef<number | null>(null);
  const sealRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let alreadyOpened = false;
    try {
      if (sessionStorage.getItem(STORAGE_KEYS.gate) === '1') {
        alreadyOpened = true;
        setDone(true);
      }
    } catch {
      /* storage unavailable, the gate simply opens normally */
    }
    const focusFrame = alreadyOpened
      ? null
      : window.requestAnimationFrame(() => sealRef.current?.focus());
    return () => {
      if (focusFrame !== null) window.cancelAnimationFrame(focusFrame);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const finish = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    try {
      sessionStorage.setItem(STORAGE_KEYS.gate, '1');
    } catch {
      /* ignore */
    }
    document.documentElement.classList.add('royal-invite-opened');
    setOpening(false);
    setDone(true);
  }, []);

  const handleSeal = () => {
    if (opening || done) return;
    setOpening(true);
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timerRef.current = window.setTimeout(finish, reduced ? 80 : 1250);
  };

  useEffect(() => {
    if (done) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !opening) finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, opening, finish]);

  if (done) return null;

  return (
    <div
      className={`royal-gate${opening ? ' is-opening' : ''}`}
      data-gate
      role="dialog"
      aria-label={t.overline}
    >
      <div className="gate-glow" aria-hidden="true" />
      <div className="gate-frame" aria-hidden="true" />

      <div className="gate-inner">
        <p className="gate-overline">
          <span className="gate-rule" aria-hidden="true" />
          {t.overline}
          <span className="gate-rule" aria-hidden="true" />
        </p>

        <div className="gate-stage">
          <div className="envelope">
            <div className="env-card">
              <span className="env-card-mono">
                <Monogram locale={locale} />
              </span>
              <span className="env-card-kicker">{t.together}</span>
              <span className="env-card-names">{t.couple}</span>
              <span className="env-card-date">{t.date}</span>
              <span className="env-card-place">{t.place}</span>
            </div>

            <div className="env-pocket" aria-hidden="true">
              <span className="env-pocket-line" />
              <span className="env-pocket-corner env-pocket-corner--a" />
              <span className="env-pocket-corner env-pocket-corner--b" />
            </div>

            <div className="flap-group" aria-hidden="true">
              <svg className="env-flap" viewBox="0 0 540 300" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="gate-flap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5a1526" />
                    <stop offset="55%" stopColor="#3d0d1b" />
                    <stop offset="100%" stopColor="#270711" />
                  </linearGradient>
                </defs>
                <path d="M0 0H540L272 296Q270 299 268 296Z" fill="url(#gate-flap)" />
                <path d="M10 6H530L270 282 10 6Z" fill="none" stroke="#d8b56b" strokeWidth="1.2" strokeOpacity=".7" />
                <path d="M22 14H518L270 268 22 14Z" fill="none" stroke="#d8b56b" strokeWidth=".7" strokeOpacity=".4" strokeDasharray="2 6" />
              </svg>
              <div className="env-plate">
                <span className="env-plate-overline">{t.together}</span>
                <span className="env-plate-couple">{t.couple}</span>
                <span className="env-plate-line" />
                <span className="env-plate-date">{t.date}</span>
              </div>
            </div>

            <button
              ref={sealRef}
              type="button"
              className="gate-seal"
              onClick={handleSeal}
              aria-label={t.sealAria}
              disabled={opening}
            >
              <span className="gate-seal-ring" aria-hidden="true" />
              <span className="gate-seal-main">{t.sealMain}</span>
              <span className="gate-seal-sub">{t.sealSub}</span>
            </button>
          </div>
        </div>

        <OrnamentDivider className="gate-divider" />
        <p className="gate-hint" role="status">
          {opening ? t.opening : t.hint}
        </p>
        <p className="gate-note">{t.guest} · {t.awaits}</p>
      </div>

      <button type="button" className="gate-skip" onClick={finish}>
        {t.skip}
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
