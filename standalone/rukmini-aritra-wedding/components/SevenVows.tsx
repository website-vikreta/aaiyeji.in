'use client';

import { useState, type CSSProperties } from 'react';
import { copy, formatTemplate, localizeDigits, type Locale } from '@/lib/content';
import { Icon } from '@/components/Icons';
import { Ornament } from '@/components/Ornaments';

const ALT_TITLES: Record<Locale, string[]> = {
  en: ['অন্নদান', 'শক্তি', 'সম্পদ', 'সুখ', 'পরিবার', 'ঋতু', 'সখ্য'],
  bn: ['Nourishment', 'Strength', 'Prosperity', 'Joy', 'Family', 'Seasons', 'Friendship'],
};

export default function SevenVows({ locale }: { locale: Locale }) {
  const t = copy[locale].rituals;
  const [active, setActive] = useState(0);
  const step = t.steps[active];
  const total = t.steps.length;

  const positions = t.steps.map((_, index) => {
    const angle = ((-90 + (index * 360) / total) * Math.PI) / 180;
    return {
      left: `${50 + 42.5 * Math.cos(angle)}%`,
      top: `${50 + 42.5 * Math.sin(angle)}%`,
    } as CSSProperties;
  });

  const go = (delta: number) => {
    setActive((current) => Math.min(total - 1, Math.max(0, current + delta)));
  };

  return (
    <div className="rituals-grid">
      <div className="vow-wheel-wrap">
        <div className="vow-wheel">
          <svg className="vow-ring" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="188" fill="none" stroke="rgba(165,28,36,.2)" strokeWidth="1.2" />
            <circle cx="200" cy="200" r="170" fill="none" stroke="#b28543" strokeWidth="1.4" strokeDasharray="2 7" opacity=".85" />
            <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(165,28,36,.14)" strokeWidth="1" />
            <circle cx="200" cy="200" r="116" fill="none" stroke="rgba(178,133,67,.38)" strokeWidth="1" strokeDasharray="4 6" />
          </svg>

          <div className="vow-center">
            <span className="vow-center-flame" aria-hidden="true">
              <Icon name="flame" size={30} />
            </span>
            <span className="vow-center-small" lang="bn">
              {t.centerSmall}
            </span>
            <span className="vow-center-main">{t.centerMain}</span>
          </div>

          <div className="vow-nodes" role="group" aria-label={t.wheelAria}>
            {t.steps.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={`vow-node${active === index ? ' is-active' : ''}`}
                style={positions[index]}
                aria-pressed={active === index}
                aria-label={`${item.round}: ${item.title}`}
                onClick={() => setActive(index)}
              >
                <span aria-hidden="true">{localizeDigits(index + 1, locale)}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="vow-hint">
          <Icon name="sparkle" size={15} />
          {t.hint}
        </p>
      </div>

      <div className="vow-panel">
        <span className="vow-watermark" aria-hidden="true">
          {localizeDigits(active + 1, locale)}
        </span>

        <div className="vow-content" key={active} aria-live="polite">
          <p className="vow-count">{formatTemplate(t.stepOf, { n: localizeDigits(active + 1, locale) })}</p>
          <h3 className="vow-title">
            {step.title}
            <span className="vow-title-alt" lang={locale === 'en' ? 'bn' : 'en'}>
              {ALT_TITLES[locale][active]}
            </span>
          </h3>
          <Ornament className="vow-ornament" />
          <blockquote className="vow-quote">“{step.body}”</blockquote>
          <p className="vow-round">{step.round}</p>
        </div>

        <div className="vow-panel-foot">
          <div className="vow-progress" aria-hidden="true">
            <span style={{ width: `${((active + 1) / total) * 100}%` }} />
          </div>
          <div className="vow-nav">
            <button type="button" className="vow-arrow is-prev" onClick={() => go(-1)} disabled={active === 0} aria-label={t.prev}>
              <Icon name="arrowRight" size={18} />
            </button>
            <button type="button" className="vow-arrow" onClick={() => go(1)} disabled={active === total - 1} aria-label={t.next}>
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
