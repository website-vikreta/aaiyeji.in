'use client';

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import {
  copy,
  googleCalendarUrl,
  ICS_FILE,
  localizeDigits,
  PALACE_MAP_URL,
  type Locale,
} from '@/lib/content';
import {
  ChapterArt,
  EventEmblem,
  GalleryArt,
  ThaliArt,
  TokenIcon,
} from '@/components/Ornaments';
import SectionHeading from '@/components/SectionHeading';

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

function Arrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {direction === 'left' ? <path d="M14.5 5.5 8 12l6.5 6.5" /> : <path d="M9.5 5.5 16 12l-6.5 6.5" />}
    </svg>
  );
}

function ActionArrow() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function handleTabKeys(
  event: ReactKeyboardEvent<HTMLButtonElement>,
  index: number,
  total: number,
  onSelect: (index: number) => void,
  focusTab: (index: number) => void,
) {
  let next: number | null = null;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % total;
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + total) % total;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = total - 1;
  if (next === null) return;
  event.preventDefault();
  onSelect(next);
  focusTab(next);
}

/* ------------------------------------------------------------------ */
/*  Story chapters                                                     */
/* ------------------------------------------------------------------ */

export function StoryChapters({ locale }: { locale: Locale }) {
  const t = copy[locale].story;
  const chapters = t.chapters;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const chapter = chapters[active];
  const total = chapters.length;

  const select = (index: number) => setActive((index + total) % total);
  const focusTab = (index: number) => tabRefs.current[index]?.focus();

  return (
    <section id="story" className="section section--wine story-section">
      <div className="story-pattern" aria-hidden="true" />
      <div className="container">
        <SectionHeading kicker={t.kicker} title={t.title} sub={t.sub} onDark />

        <div className="story-shell">
          <div className="story-visual" role="img" aria-label={chapter.artAlt}>
            <ChapterArt key={chapter.id} id={chapter.id} className="story-art" />
            <span className="story-num" aria-hidden="true">
              {chapter.number}
            </span>
            <span className="story-period">{chapter.period}</span>
          </div>

          <div
            className="story-content"
            key={chapter.id}
            role="tabpanel"
            id="story-panel"
            aria-labelledby={`story-tab-${chapter.id}`}
            tabIndex={0}
          >
            <p className="story-quote">“{chapter.quote}”</p>
            <h3 className="story-title">{chapter.title}</h3>
            <p className="story-text">{chapter.text}</p>

            <div className="story-controls">
              <button type="button" className="round-btn" onClick={() => select(active - 1)} aria-label={t.prev}>
                <Arrow direction="left" />
              </button>
              <span className="story-counter" aria-hidden="true">
                {localizeDigits(String(active + 1).padStart(2, '0'), locale)}
                <i>/</i>
                {localizeDigits(String(total).padStart(2, '0'), locale)}
              </span>
              <button type="button" className="round-btn" onClick={() => select(active + 1)} aria-label={t.next}>
                <Arrow direction="right" />
              </button>
            </div>
          </div>
        </div>

        <div className="story-tabs" role="tablist" aria-label={t.tabAria}>
          {chapters.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`story-tab-${item.id}`}
              aria-selected={active === index}
              aria-controls="story-panel"
              tabIndex={active === index ? 0 : -1}
              className={`story-tab${active === index ? ' is-active' : ''}`}
              onClick={() => select(index)}
              onKeyDown={(event) => handleTabKeys(event, index, total, select, focusTab)}
            >
              <span className="story-tab-num">{item.number}</span>
              <span className="story-tab-label">{item.tab}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Events showcase                                                    */
/* ------------------------------------------------------------------ */

export function EventsShowcase({ locale }: { locale: Locale }) {
  const t = copy[locale].events;
  const events = t.items;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const event = events[active];
  const total = events.length;

  const select = (index: number) => setActive((index + total) % total);
  const focusTab = (index: number) => tabRefs.current[index]?.focus();

  return (
    <section id="events" className="section section--ivory events-section">
      <div className="container">
        <SectionHeading kicker={t.kicker} title={t.title} sub={t.sub} />

        <div className="events-tabs" role="tablist" aria-label={t.tabAria}>
          {events.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`event-tab-${item.id}`}
              aria-selected={active === index}
              aria-controls="event-panel"
              tabIndex={active === index ? 0 : -1}
              className={`event-tab${active === index ? ' is-active' : ''}`}
              onClick={() => select(index)}
              onKeyDown={(event) => handleTabKeys(event, index, total, select, focusTab)}
            >
              <span className="event-tab-day">{item.shortDay}</span>
              <span className="event-tab-date">{item.shortDate}</span>
              <span className="event-tab-name">{item.name}</span>
            </button>
          ))}
        </div>

        <div
          className="event-panel"
          key={event.id}
          role="tabpanel"
          id="event-panel"
          aria-labelledby={`event-tab-${event.id}`}
          tabIndex={0}
        >
          <div className="event-detail">
            <div className="event-detail-top">
              <p className="event-tagline">{event.tagline}</p>
              <span className="event-index" aria-hidden="true">
                {localizeDigits(String(active + 1).padStart(2, '0'), locale)} / {localizeDigits(String(total).padStart(2, '0'), locale)}
              </span>
            </div>
            <h3 className="event-name">{event.name}</h3>
            <p className="event-date">{event.date}</p>

            <p className="event-desc">{event.description}</p>

            <dl className="event-meta">
              <div>
                <dt>{t.timeLabel}</dt>
                <dd>{event.time}</dd>
              </div>
              <div>
                <dt>{t.venueLabel}</dt>
                <dd>
                  {event.venue}
                  <small>{event.venueNote}</small>
                </dd>
              </div>
              <div>
                <dt>{t.attireLabel}</dt>
                <dd>
                  {event.attire}
                  <small>{event.attireNote}</small>
                </dd>
              </div>
            </dl>

            <div className="event-actions">
              <a
                className="btn btn--wine"
                href={googleCalendarUrl(locale, event.id)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.calBtn}
                <ActionArrow />
              </a>
              <a
                className="btn btn--outline"
                href={PALACE_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.mapBtn}
                <ActionArrow />
              </a>
            </div>
          </div>

          <aside className={`event-ticket event-ticket--${event.id}`} aria-label={`${t.ticketLabel}: ${event.name}`}>
            <div className="ticket-head">
              <span>{t.ticketLabel}</span>
              <span>{event.dayLabel}</span>
            </div>
            <EventEmblem id={event.id} className="ticket-emblem" />
            <p className="ticket-tagline">{event.tagline}</p>
            <p className="ticket-name">{event.name}</p>
            <p className="ticket-date">{event.shortDate}</p>
            <div className="ticket-rule" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>
            <div className="ticket-row">
              <span>{t.timeLabel}</span>
              <strong>{event.time}</strong>
            </div>
            <div className="ticket-row">
              <span>{t.attireLabel}</span>
              <strong>{event.attire}</strong>
            </div>
            <div className="ticket-swatches" aria-hidden="true">
              {event.palette.map((color) => (
                <i key={color} style={{ backgroundColor: color }} />
              ))}
            </div>
            <p className="ticket-quote">“{event.quote}”</p>
          </aside>
        </div>

        <div className="events-footer">
          <div className="events-arrows">
            <button type="button" className="round-btn round-btn--wine" onClick={() => select(active - 1)} aria-label={t.prev}>
              <Arrow direction="left" />
            </button>
            <button type="button" className="round-btn round-btn--wine" onClick={() => select(active + 1)} aria-label={t.next}>
              <Arrow direction="right" />
            </button>
          </div>
          <a className="link-underline link-underline--wine" href={ICS_FILE} download="ishani-aryaman.ics">
            {t.icsBtn}
            <ActionArrow />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Feast menu                                                         */
/* ------------------------------------------------------------------ */

export function FeastMenu({ locale }: { locale: Locale }) {
  const t = copy[locale].feast;
  const categories = t.items;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const category = categories[active];
  const total = categories.length;

  const select = (index: number) => setActive((index + total) % total);
  const focusTab = (index: number) => tabRefs.current[index]?.focus();

  return (
    <section id="feast" className="section section--emerald feast-section">
      <div className="feast-pattern" aria-hidden="true" />
      <div className="container">
        <SectionHeading kicker={t.kicker} title={t.title} sub={t.sub} onDark />

        <div className="feast-tabs" role="tablist" aria-label={t.tabAria}>
          {categories.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`feast-tab-${item.id}`}
              aria-selected={active === index}
              aria-controls="feast-panel"
              tabIndex={active === index ? 0 : -1}
              className={`feast-tab${active === index ? ' is-active' : ''}`}
              onClick={() => select(index)}
              onKeyDown={(event) => handleTabKeys(event, index, total, select, focusTab)}
            >
              <span>{localizeDigits(String(index + 1).padStart(2, '0'), locale)}</span>
              {item.tab}
            </button>
          ))}
        </div>

        <div className="feast-shell">
          <div
            className="menu-card"
            key={category.id}
            role="tabpanel"
            id="feast-panel"
            aria-labelledby={`feast-tab-${category.id}`}
            tabIndex={0}
          >
            <div className="menu-card-head">
              <h3>{category.title}</h3>
              <p>{category.note}</p>
            </div>
            <ul className="dish-list">
              {category.dishes.map((dish, index) => (
                <li key={dish.name} className="dish">
                  <span className="dish-num" aria-hidden="true">
                    {localizeDigits(String(index + 1).padStart(2, '0'), locale)}
                  </span>
                  <div>
                    <h4>{dish.name}</h4>
                    <p>{dish.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="thali-stage">
            <ThaliArt className="thali-art" />
            <div className="thali-ring" aria-hidden="true" />
            <p className="feast-note">{t.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Gallery + lightbox                                                 */
/* ------------------------------------------------------------------ */

export function GallerySection({ locale }: { locale: Locale }) {
  const t = copy[locale].gallery;
  const items = t.items;
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const total = items.length;

  const step = (delta: number) => {
    setActive((current) => (current === null ? current : (current + delta + total) % total));
  };

  useEffect(() => {
    if (!open) return;
    lastFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActive(null);
      } else if (event.key === 'ArrowRight') {
        setActive((current) => (current === null ? current : (current + 1) % total));
      } else if (event.key === 'ArrowLeft') {
        setActive((current) => (current === null ? current : (current - 1 + total) % total));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [open, total]);

  const current = active !== null ? items[active] : null;

  return (
    <section id="gallery" className="section section--ivory gallery-section">
      <div className="container">
        <SectionHeading kicker={t.kicker} title={t.title} sub={t.sub} />
        <p className="gallery-hint">{t.hint}</p>

        <div className="gallery-grid">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-card gallery-card--${item.id}`}
              onClick={() => setActive(index)}
              aria-label={`${t.openAria}: ${item.title}`}
            >
              <span className="gallery-art-wrap" aria-hidden="true">
                <GalleryArt id={item.id} className="gallery-art" />
              </span>
              <span className="gallery-overlay" aria-hidden="true">
                <span className="gallery-expand">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
                  </svg>
                </span>
                <span className="gallery-card-num">{localizeDigits(String(index + 1).padStart(2, '0'), locale)}</span>
              </span>
              <span className="gallery-meta">
                <span className="gallery-title">{item.title}</span>
                <span className="gallery-caption">{item.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {open && current ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <div className="lightbox-inner">
            <button
              ref={closeRef}
              type="button"
              className="lightbox-close"
              onClick={() => setActive(null)}
              aria-label={t.close}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M5 5l14 14M19 5 5 19" />
              </svg>
            </button>

            <div className="lightbox-stage">
              <button type="button" className="lightbox-arrow lightbox-arrow--prev" onClick={() => step(-1)} aria-label={t.prev}>
                <Arrow direction="left" />
              </button>
              <div className="lightbox-art" role="img" aria-label={current.artAlt}>
                <GalleryArt key={current.id} id={current.id} className="lightbox-svg" />
              </div>
              <button type="button" className="lightbox-arrow lightbox-arrow--next" onClick={() => step(1)} aria-label={t.next}>
                <Arrow direction="right" />
              </button>
            </div>

            <div className="lightbox-caption">
              <p className="lightbox-count" aria-hidden="true">
                {localizeDigits(String((active ?? 0) + 1).padStart(2, '0'), locale)} / {localizeDigits(String(total).padStart(2, '0'), locale)}
              </p>
              <h3 id="lightbox-title">{current.title}</h3>
              <p>{current.caption}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Blessing flip cards                                                */
/* ------------------------------------------------------------------ */

export function BlessingsSection({ locale }: { locale: Locale }) {
  const t = copy[locale].blessings;
  const [flipped, setFlipped] = useState<string[]>([]);

  const toggle = (id: string) => {
    setFlipped((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  return (
    <section id="blessings" className="section section--wine blessings-section">
      <div className="blessings-pattern" aria-hidden="true" />
      <div className="container">
        <SectionHeading kicker={t.kicker} title={t.title} sub={t.sub} onDark />
        <p className="blessings-hint">{t.hint}</p>

        <div className="token-grid">
          {t.items.map((item, index) => {
            const isFlipped = flipped.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                className={`token-card${isFlipped ? ' is-flipped' : ''}`}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? `${item.name}, ${item.blessingTitle}: ${item.blessing} ${t.unflipAria}`
                    : `${item.name}, ${t.flipAria}`
                }
                onClick={() => toggle(item.id)}
              >
                <span className="token-inner">
                  <span className="token-face token-front" aria-hidden="true">
                    <span className="token-index">{localizeDigits(String(index + 1).padStart(2, '0'), locale)}</span>
                    <span className="token-corner token-corner--tl" />
                    <span className="token-corner token-corner--br" />
                    <TokenIcon id={item.id} className="token-icon" />
                    <span className="token-name">{item.name}</span>
                    <span className="token-sub">{item.subtitle}</span>
                    <span className="token-tap">{t.hint.split(',')[0].trim()}</span>
                  </span>
                  <span className="token-face token-back" aria-hidden="true">
                    <span className="token-back-top">
                      <TokenIcon id={item.id} className="token-icon token-icon--small" />
                      <span>{item.name}</span>
                    </span>
                    <span className="token-blessing-title">{item.blessingTitle}</span>
                    <span className="token-blessing-text">{item.blessing}</span>
                    <span className="token-back-mark" aria-hidden="true">
                      ✦
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
