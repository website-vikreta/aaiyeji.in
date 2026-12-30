'use client';

import { useEffect, useState } from 'react';
import { copy, ICS_HREF, localizeDigits, pad2, WEDDING_TARGET_ISO, type Locale } from '@/lib/content';
import { Icon } from '@/components/Icons';

const TARGET = Date.parse(WEDDING_TARGET_ISO);

export default function Countdown({ locale }: { locale: Locale }) {
  const t = copy[locale].countdown;
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = now === null ? null : Math.max(0, TARGET - now);
  const done = diff !== null && diff === 0;

  const parts = (() => {
    if (diff === null) return null;
    const totalSeconds = Math.floor(diff / 1000);
    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };
  })();

  const units = [
    { key: 'days', label: t.days, value: parts ? localizeDigits(String(parts.days).padStart(2, '0'), locale) : '--' },
    { key: 'hours', label: t.hours, value: parts ? localizeDigits(pad2(parts.hours), locale) : '--' },
    { key: 'minutes', label: t.minutes, value: parts ? localizeDigits(pad2(parts.minutes), locale) : '--' },
    { key: 'seconds', label: t.seconds, value: parts ? localizeDigits(pad2(parts.seconds), locale) : '--' },
  ];

  return (
    <section className="countdown-band" aria-label={t.aria}>
      <div className="container countdown-inner">
        <div className="countdown-copy">
          <span className="countdown-kicker">{t.kicker}</span>
          <h2 className="countdown-title">{t.label}</h2>
          <p className="countdown-sub">{t.sub}</p>
          <a className="countdown-ics" href={ICS_HREF} download="rukmini-aritra-wedding.ics">
            <Icon name="download" size={16} />
            {t.ics}
          </a>
        </div>

        {done ? (
          <p className="countdown-done" role="status">
            {t.done}
          </p>
        ) : (
          <div className="countdown-grid" role="timer" aria-live="off">
            {units.map((unit) => (
              <div className="count-box" key={unit.key}>
                <span className="count-num">{unit.value}</span>
                <span className="count-label">{unit.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
