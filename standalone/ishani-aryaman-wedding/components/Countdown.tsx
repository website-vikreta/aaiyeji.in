'use client';

import { useEffect, useState } from 'react';
import {
  copy,
  ICS_FILE,
  localizeDigits,
  WEDDING_LAGNA_ISO,
  type Locale,
} from '@/lib/content';

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

function getRemaining(): Remaining {
  const diff = new Date(WEDDING_LAGNA_ISO).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    finished: false,
  };
}

export default function Countdown({ locale }: { locale: Locale }) {
  const t = copy[locale].hero;
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    setRemaining(getRemaining());
    const id = window.setInterval(() => setRemaining(getRemaining()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const fmt = (value: number, pad = 2) =>
    remaining ? localizeDigits(String(value).padStart(pad, '0'), locale) : '––';

  const units = [
    { key: 'days', value: fmt(remaining?.days ?? 0), label: t.days },
    { key: 'hours', value: fmt(remaining?.hours ?? 0), label: t.hours },
    { key: 'minutes', value: fmt(remaining?.minutes ?? 0), label: t.minutes },
    { key: 'seconds', value: fmt(remaining?.seconds ?? 0), label: t.seconds },
  ];

  return (
    <div className="hero-countdown-wrap">
      <p className="countdown-cap">{remaining?.finished ? t.until : t.countdownLabel}</p>
      <div className="countdown" role="group" aria-label={`${t.countdownLabel}: ${t.until}`}>
        {units.map((unit) => (
          <div className="count-box" key={unit.key}>
            <span className="count-num">{unit.value}</span>
            <span className="count-label">{unit.label}</span>
          </div>
        ))}
      </div>
      <a className="countdown-cal" href={ICS_FILE} download="ishani-aryaman.ics">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
          <path d="M3.5 10h17M8 3.5v4M16 3.5v4M8 14h3M13 14h3M8 17h3" />
        </svg>
        {t.calLabel}
      </a>
    </div>
  );
}
