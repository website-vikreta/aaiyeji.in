import type { CSSProperties } from 'react';
import {
  copy,
  EVENT_ORDER,
  eventMeta,
  googleCalendarUrl,
  localizeDigits,
  MAPS_URL,
  type Locale,
} from '@/lib/content';
import Countdown from '@/components/Countdown';
import Header from '@/components/Header';
import { Icon } from '@/components/Icons';
import InvitationGate from '@/components/InvitationGate';
import { AlponaCorner, HeroArch, LogoMark, MapArt, Ornament, StoryArt } from '@/components/Ornaments';
import RsvpForm from '@/components/RsvpForm';
import SevenVows from '@/components/SevenVows';

function delay(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties;
}

function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale].hero;
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-ring hero-ring-one" />
        <span className="hero-ring hero-ring-two" />
        <span className="hero-dots" />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">{t.eyebrow}</p>
          <h1 id="hero-heading" className="hero-names">
            <span className="hero-name">{t.nameTop}</span>
            <span className="hero-amp-row">
              <span className="hero-amp">{t.amp}</span>
              <span className="hero-name">{t.nameBottom}</span>
            </span>
          </h1>
          <p className="hero-alt" lang={locale === 'en' ? 'bn' : 'en'}>
            {t.altScript}
          </p>
          <p className="hero-lead">{t.lead}</p>
          <ul className="hero-meta">
            <li>
              <Icon name="calendar" size={18} />
              <span>{t.date}</span>
            </li>
            <li>
              <Icon name="pin" size={18} />
              <span>{t.venue}</span>
            </li>
          </ul>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#patrika">
              <Icon name="diya" size={18} />
              {t.primary}
            </a>
            <a className="btn btn-outline" href="#events">
              {t.secondary}
              <Icon name="arrowDown" size={17} />
            </a>
          </div>
          <p className="hero-scroll">
            <span className="hero-scroll-line" aria-hidden="true" />
            {t.scrollHint}
          </p>
        </div>

        <div className="hero-visual">
          <HeroArch
            locale={locale}
            ariaLabel={t.archAria}
            overline={t.archOverline}
            monogram={t.monogram}
            archDate={t.archDate}
            caption={t.caption}
          />
        </div>
      </div>
    </section>
  );
}

function Patrika({ locale }: { locale: Locale }) {
  const t = copy[locale].patrika;
  return (
    <section id="patrika" className="patrika section" aria-labelledby="patrika-heading">
      <div className="container patrika-grid">
        <div className="patrika-copy reveal">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="patrika-heading" className="display patrika-heading">
            {t.heading}
          </h2>
          <p className="section-lead">{t.intro}</p>

          <dl className="patrika-stats">
            {t.stats.map((stat) => (
              <div key={stat.label} className="patrika-stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <p className="patrika-sign">
            <span aria-hidden="true">
              <Icon name="heart" size={15} />
            </span>
            {t.sign}
          </p>
        </div>

        <div className="reveal" style={delay(120)}>
          <article className="patrika-card" aria-label={t.cardAria}>
            <AlponaCorner className="patrika-corner patrika-corner-tl" />
            <AlponaCorner className="patrika-corner patrika-corner-br" />
            <div className="patrika-inner">
              <p className="patrika-invocation" lang="bn">
                {t.invocation}
              </p>
              <p className="patrika-invocation-sub">{t.invocationSub}</p>
              <Ornament className="patrika-ornament" />
              <p className="patrika-blessing">{t.blessingLine}</p>
              <p className="patrika-family">{t.brideLine}</p>
              {t.brideRole ? <p className="patrika-role">{t.brideRole}</p> : null}
              <p className="patrika-name">{t.brideName}</p>
              <p className="patrika-connector">{t.connector}</p>
              <p className="patrika-name">{t.groomName}</p>
              <p className="patrika-role">{t.groomRole}</p>
              <p className="patrika-closing">{t.closingLine}</p>
              <div className="patrika-card-divider" aria-hidden="true">
                <span />
              </div>
              <p className="patrika-date">{t.dateLine}</p>
              <p className="patrika-venue">{t.venueLine}</p>
              <p className="patrika-footer">{t.footer}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Story({ locale }: { locale: Locale }) {
  const t = copy[locale].story;
  const variants = ['book', 'rain', 'temple'] as const;
  return (
    <section id="story" className="story section" aria-labelledby="story-heading">
      <div className="story-glow" aria-hidden="true" />
      <div className="container">
        <div className="section-head section-head--center section-head--on-dark reveal">
          <p className="eyebrow eyebrow--light">{t.eyebrow}</p>
          <h2 id="story-heading" className="display story-heading">
            {t.heading}
          </h2>
          <p className="section-lead section-lead--light">{t.intro}</p>
        </div>

        <ol className="story-grid">
          {t.chapters.map((chapter, index) => (
            <li
              key={chapter.year}
              className={`story-card reveal${index === 1 ? ' story-card--offset' : ''}`}
              style={delay(index * 100)}
            >
              <div className="story-art-wrap">
                <StoryArt variant={variants[index]} label={t.artAria[index]} />
                <span className="story-num" aria-hidden="true">
                  {localizeDigits(String(index + 1).padStart(2, '0'), locale)}
                </span>
              </div>
              <div className="story-body">
                <p className="story-meta">
                  <span>{chapter.place}</span>
                  <span className="story-meta-dot" aria-hidden="true" />
                  <span>{chapter.year}</span>
                </p>
                <h3 className="story-title">{chapter.title}</h3>
                <p className="story-text">{chapter.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Rituals({ locale }: { locale: Locale }) {
  const t = copy[locale].rituals;
  return (
    <section id="rituals" className="rituals section" aria-labelledby="rituals-heading">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="rituals-heading" className="display">
            {t.heading}
          </h2>
          <p className="section-lead">{t.intro}</p>
        </div>
        <SevenVows locale={locale} />
      </div>
    </section>
  );
}

function Events({ locale }: { locale: Locale }) {
  const t = copy[locale].events;
  return (
    <section id="events" className="events section" aria-labelledby="events-heading">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="events-heading" className="display">
            {t.heading}
          </h2>
          <p className="section-lead">{t.intro}</p>
        </div>

        <div className="events-grid">
          {EVENT_ORDER.map((id, index) => {
            const item = t.items[id];
            const meta = eventMeta[id];
            return (
              <article
                key={id}
                className={`event-card event-card--${meta.accent} reveal${meta.featured ? ' event-card--featured' : ''}`}
                style={delay(index * 70)}
              >
                <div className="event-date">
                  <span className="event-day">{item.day}</span>
                  <span className="event-date-text">
                    <span className="event-month">{item.month}</span>
                    <span className="event-weekday">
                      {item.weekday} · {item.year}
                    </span>
                  </span>
                </div>
                <div className="event-content">
                  <p className="event-kicker">{item.kicker}</p>
                  <h3 className="event-title">{item.title}</h3>
                  <p className="event-subtitle">{item.subtitle}</p>
                  <div className="event-meta">
                    <span>
                      <Icon name="clock" size={17} />
                      {item.time}
                    </span>
                    <span>
                      <Icon name="pin" size={17} />
                      {item.venue}
                    </span>
                  </div>
                  <p className="event-desc">{item.description}</p>
                  <div className="event-foot">
                    <span className="event-dress">
                      <span className="event-dress-label">{t.dressLabel}</span>
                      {item.dress}
                    </span>
                    <a
                      className="event-cal"
                      href={googleCalendarUrl(id, locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.addCalendarAriaPrefix}${item.title}${t.addCalendarAriaSuffix}`}
                    >
                      <Icon name="calendar" size={16} />
                      {t.addCalendar}
                      <Icon name="external" size={13} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}

          <aside className="event-note reveal" aria-label={t.goodToKnowTitle}>
            <div className="event-note-head">
              <Icon name="sparkle" size={22} />
              <h3>{t.goodToKnowTitle}</h3>
            </div>
            <ul>
              {t.goodToKnow.map((note) => (
                <li key={note}>
                  <span className="event-note-bullet" aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Venue({ locale }: { locale: Locale }) {
  const t = copy[locale].venue;
  return (
    <section id="venue" className="venue section" aria-labelledby="venue-heading">
      <div className="container">
        <div className="section-head section-head--split section-head--on-dark reveal">
          <div>
            <p className="eyebrow eyebrow--light">{t.eyebrow}</p>
            <h2 id="venue-heading" className="display">
              {t.heading}
            </h2>
          </div>
          <p className="section-lead section-lead--light">{t.intro}</p>
        </div>

        <div className="venue-grid">
          <div className="venue-map-card reveal">
            <MapArt locale={locale} labels={t.mapLabels} ariaLabel={t.mapAria} />
            <div className="venue-address">
              <div className="venue-address-copy">
                <span className="venue-address-label">{t.addressLabel}</span>
                <p>{t.address}</p>
              </div>
              <a className="btn btn-primary btn-sm venue-map-btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                <Icon name="map" size={17} />
                {t.mapCta}
                <Icon name="external" size={13} />
              </a>
            </div>
          </div>

          <div className="travel-grid">
            {t.travel.map((item, index) => (
              <article key={item.title} className="travel-card reveal" style={delay(index * 70)}>
                <span className="travel-icon" aria-hidden="true">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="local-guide reveal">
          <div className="local-guide-head">
            <p className="eyebrow eyebrow--light">{locale === 'bn' ? 'একটু ঘুরে আসুন' : 'Local charms'}</p>
            <h3>{t.guideHeading}</h3>
          </div>
          {t.guide.map((item, index) => (
            <div key={item.title} className="local-item">
              <span className="local-num" aria-hidden="true">
                {localizeDigits(String(index + 1).padStart(2, '0'), locale)}
              </span>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Rsvp({ locale }: { locale: Locale }) {
  const t = copy[locale].rsvp;
  return (
    <section id="rsvp" className="rsvp section" aria-labelledby="rsvp-heading">
      <div className="rsvp-bg" aria-hidden="true" />
      <div className="container rsvp-grid">
        <div className="rsvp-copy reveal">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="rsvp-heading" className="display rsvp-heading">
            {t.heading}
          </h2>
          <p className="section-lead">{t.body}</p>

          <div className="rsvp-deadline">
            <span>{t.deadlineLabel}</span>
            <strong>{t.deadline}</strong>
          </div>

          <ul className="rsvp-notes">
            {t.notes.map((note) => (
              <li key={note}>
                <span className="rsvp-note-icon" aria-hidden="true">
                  <Icon name="check" size={13} />
                </span>
                {note}
              </li>
            ))}
          </ul>
        </div>

        <div className="rsvp-form-wrap reveal" style={delay(110)}>
          <RsvpForm locale={locale} />
        </div>
      </div>
    </section>
  );
}

function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const f = t.footer;
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <LogoMark className="footer-mark" />
        <p className="footer-overline" lang="bn">
          শুভ বিবাহ · শুভমস্তু
        </p>
        <p className="footer-names">{t.header.brandName}</p>
        <p className="footer-date">{t.gate.date}</p>

        <nav className="footer-nav" aria-label={t.header.navAria}>
          {t.header.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer-bottom">
          <p>{f.rights}</p>
          <p className="footer-tagline">
            {f.tagline} <span aria-hidden="true">·</span> {f.hashtag}
          </p>
          <a href="#top" className="footer-top">
            {f.backToTop}
            <Icon name="arrowUp" size={15} />
          </a>
        </div>
        <p className="footer-made">
          <span>
            Made with love by <a href="https://aaiyeji.in" target="_blank" rel="noreferrer">Aaiyeji.in</a>
          </span>
          <Icon name="heart" size={13} />
        </p>
      </div>
    </footer>
  );
}

export default function WeddingSite({ locale }: { locale: Locale }) {
  return (
    <div id="top" className={`site locale-${locale}`} lang={locale}>
      <a className="skip-link" href="#main">
        {locale === 'bn' ? 'মূল অংশে যান' : 'Skip to content'}
      </a>
      <InvitationGate locale={locale} />
      <Header locale={locale} />
      <main id="main" tabIndex={-1}>
        <Hero locale={locale} />
        <Countdown locale={locale} />
        <Patrika locale={locale} />
        <Story locale={locale} />
        <Rituals locale={locale} />
        <Events locale={locale} />
        <Venue locale={locale} />
        <Rsvp locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
