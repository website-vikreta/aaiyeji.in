'use client';

import { useEffect, useRef, useState } from 'react';
import { copy, INVITE_KEY, type Locale } from '@/lib/content';
import { Icon } from '@/components/Icons';
import { AlponaCorner, Ornament } from '@/components/Ornaments';

type Phase = 'open' | 'closing' | 'closed';

export default function InvitationGate({ locale }: { locale: Locale }) {
  const t = copy[locale].gate;
  const [phase, setPhase] = useState<Phase>('open');
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let alreadyOpened = false;
    try {
      alreadyOpened = sessionStorage.getItem(INVITE_KEY) === '1';
    } catch {
      alreadyOpened = false;
    }

    if (alreadyOpened) {
      document.documentElement.classList.add('invite-opened');
      setPhase('closed');
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    buttonRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (phase !== 'open') return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        try {
          sessionStorage.setItem(INVITE_KEY, '1');
        } catch {
          /* sessionStorage unavailable, continue without persistence */
        }
        document.documentElement.classList.add('invite-opened');
        document.body.style.overflow = '';
        setPhase('closing');
        window.setTimeout(() => setPhase('closed'), 480);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  const dismiss = () => {
    if (phase !== 'open') return;
    try {
      sessionStorage.setItem(INVITE_KEY, '1');
    } catch {
      /* sessionStorage unavailable, continue without persistence */
    }
    document.documentElement.classList.add('invite-opened');
    document.body.style.overflow = '';
    setPhase('closing');
    window.setTimeout(() => setPhase('closed'), 480);
  };

  if (phase === 'closed') return null;

  return (
    <div className={`gate${phase === 'closing' ? ' is-closing' : ''}`} data-gate role="dialog" aria-label={t.aria}>
      <AlponaCorner className="gate-corner gate-corner-tl" />
      <AlponaCorner className="gate-corner gate-corner-br" />
      <div className="gate-inner">
        <p className="gate-overline">{t.overline}</p>
        <Ornament className="gate-ornament" />
        <p className="gate-names">
          <span className="gate-name">{t.nameTop}</span>
          <span className="gate-amp">{t.amp}</span>
          <span className="gate-name">{t.nameBottom}</span>
        </p>
        <p className="gate-alt">{t.altScript}</p>
        <p className="gate-date">{t.date}</p>
        <p className="gate-sub">{t.subtitle}</p>

        <button ref={buttonRef} type="button" className="gate-seal" onClick={dismiss} aria-label={t.openAria}>
          <span className="gate-seal-icon" aria-hidden="true">
            <Icon name="diya" size={26} />
          </span>
          <span className="gate-seal-text">{t.openButton}</span>
          <span className="gate-seal-sub">{t.openSub}</span>
        </button>

        <p className="gate-hint">{t.hint}</p>
      </div>
    </div>
  );
}
