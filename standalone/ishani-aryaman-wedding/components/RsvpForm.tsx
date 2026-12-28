'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  copy,
  formatSavedDate,
  getEvent,
  localizeDigits,
  STORAGE_KEYS,
  type EventId,
  type Locale,
} from '@/lib/content';
import { Monogram } from '@/components/Ornaments';

const EVENT_IDS: EventId[] = ['mehendi', 'holud', 'bibaho', 'reception'];
const MEALS = ['amish', 'niramish'] as const;

type Attending = '' | 'yes' | 'no';
type Meal = (typeof MEALS)[number];

interface RsvpData {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  events: EventId[];
  meal: Meal;
  note: string;
  savedAt: string;
  passId: string;
}

interface FormState {
  name: string;
  attending: Attending;
  guests: number;
  events: EventId[];
  meal: Meal;
  note: string;
}

type FieldErrors = Partial<Record<'name' | 'attend' | 'events', string>>;

const INITIAL_FORM: FormState = {
  name: '',
  attending: '',
  guests: 1,
  events: [...EVENT_IDS],
  meal: 'amish',
  note: '',
};

function isRsvpData(value: unknown): value is RsvpData {
  if (!value || typeof value !== 'object') return false;
  const data = value as Record<string, unknown>;
  if (typeof data.name !== 'string' || !data.name.trim()) return false;
  if (data.attending !== 'yes' && data.attending !== 'no') return false;
  if (typeof data.guests !== 'number' || !Number.isInteger(data.guests)) return false;
  if (data.guests < 1 || data.guests > 6) return false;
  if (!Array.isArray(data.events)) return false;
  if (!data.events.every((item) => EVENT_IDS.includes(item as EventId))) return false;
  if (data.meal !== 'amish' && data.meal !== 'niramish') return false;
  if (typeof data.note !== 'string') return false;
  if (typeof data.savedAt !== 'string') return false;
  if (typeof data.passId !== 'string') return false;
  return !Number.isNaN(new Date(data.savedAt).getTime());
}

function toForm(data: RsvpData): FormState {
  return {
    name: data.name,
    attending: data.attending,
    guests: data.guests,
    events: data.events.length ? [...data.events] : [...EVENT_IDS],
    meal: data.meal,
    note: data.note,
  };
}

export default function RsvpForm({ locale }: { locale: Locale }) {
  const t = copy[locale].rsvp;
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saved, setSaved] = useState<RsvpData | null>(null);
  const [editing, setEditing] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const passRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.rsvp);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (isRsvpData(parsed)) {
        setSaved(parsed);
        setForm(toForm(parsed));
      }
    } catch {
      /* corrupted or unavailable storage, start fresh */
    }
  }, []);

  const clearError = (key: keyof FieldErrors) => {
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const toggleEvent = (id: EventId) => {
    clearError('events');
    setForm((current) => {
      const has = current.events.includes(id);
      const events = has
        ? current.events.filter((item) => item !== id)
        : EVENT_IDS.filter((item) => item === id || current.events.includes(item));
      return { ...current, events };
    });
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (form.name.trim().length < 2) next.name = t.nameError;
    if (!form.attending) next.attend = t.attendError;
    if (form.attending === 'yes' && form.events.length === 0) next.events = t.eventsError;
    return next;
  };

  const focusFirstInvalid = () => {
    window.setTimeout(() => {
      const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      invalid?.focus({ preventScroll: false });
    }, 0);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid();
      return;
    }
    const attending = form.attending === 'yes' ? 'yes' : 'no';
    const data: RsvpData = {
      name: form.name.trim().replace(/\s+/g, ' '),
      attending,
      guests: attending === 'yes' ? form.guests : 1,
      events: attending === 'yes' ? [...form.events].sort(
        (a, b) => EVENT_IDS.indexOf(a) - EVENT_IDS.indexOf(b),
      ) : [],
      meal: form.meal,
      note: form.note.trim(),
      savedAt: new Date().toISOString(),
      passId: `IA-2027-${Math.floor(1000 + Math.random() * 9000)}`,
    };
    try {
      window.localStorage.setItem(STORAGE_KEYS.rsvp, JSON.stringify(data));
    } catch {
      /* storage may be unavailable, the pass still shows for this visit */
    }
    setSaved(data);
    setErrors({});
    setEditing(false);
    window.requestAnimationFrame(() => passRef.current?.focus({ preventScroll: true }));
  };

  const startEdit = () => {
    if (saved) setForm(toForm(saved));
    setErrors({});
    setEditing(true);
    window.requestAnimationFrame(() => nameRef.current?.focus({ preventScroll: true }));
  };

  const cancelEdit = () => {
    setErrors({});
    setEditing(false);
  };

  const removeReply = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.rsvp);
    } catch {
      /* ignore */
    }
    setSaved(null);
    setForm(INITIAL_FORM);
    setEditing(false);
    setErrors({});
    window.requestAnimationFrame(() => nameRef.current?.focus({ preventScroll: true }));
  };

  if (saved && !editing) {
    const attendingYes = saved.attending === 'yes';
    return (
      <div className="pass-wrap">
        <article className={`pass-card${attendingYes ? ' is-yes' : ' is-no'}`}>
          <span className="pass-corner pass-corner--tl" aria-hidden="true" />
          <span className="pass-corner pass-corner--tr" aria-hidden="true" />
          <span className="pass-corner pass-corner--bl" aria-hidden="true" />
          <span className="pass-corner pass-corner--br" aria-hidden="true" />
          <div className="pass-top">
            <span className="pass-kicker">{t.passKicker}</span>
            <span className="pass-id">
              {t.passIdLabel}: <strong>{localizeDigits(saved.passId, locale)}</strong>
            </span>
          </div>

          <div className="pass-crest" aria-hidden="true">
            <Monogram locale={locale} className="pass-mono" />
          </div>

          <h3 className="pass-title" ref={passRef} tabIndex={-1}>
            {t.passTitle}
          </h3>
          <p className="pass-greeting" role="status">
            {attendingYes ? t.greetingYes : t.greetingNo}
          </p>

          <div className="pass-name-block">
            <span>{t.passFor}</span>
            <strong>{saved.name}</strong>
          </div>

          <p className={`pass-status${attendingYes ? ' is-yes' : ' is-no'}`}>
            <span aria-hidden="true">✦</span>
            {attendingYes ? t.passAttending : t.passRegrets}
            <span aria-hidden="true">✦</span>
          </p>

          <dl className="pass-details">
            {attendingYes ? (
              <>
                <div>
                  <dt>{t.passGuests}</dt>
                  <dd>{localizeDigits(saved.guests, locale)}</dd>
                </div>
                <div>
                  <dt>{t.passEvents}</dt>
                  <dd>{saved.events.map((id) => getEvent(locale, id).name).join(' · ')}</dd>
                </div>
                <div>
                  <dt>{t.passMeal}</dt>
                  <dd>{saved.meal === 'amish' ? t.mealAmish : t.mealNiramish}</dd>
                </div>
              </>
            ) : null}
            {saved.note ? (
              <div className="pass-note-row">
                <dt>{t.passNote}</dt>
                <dd className="pass-note">“{saved.note}”</dd>
              </div>
            ) : null}
          </dl>

          <div className="pass-foot">
            <div>
              <span>{t.passDateLabel}</span>
              <strong>{formatSavedDate(saved.savedAt, locale)}</strong>
            </div>
            <div className="pass-foot-names">
              <span>{copy[locale].header.brandName}</span>
              <strong>{copy[locale].footer.date}</strong>
            </div>
          </div>

          <span className="pass-seal" aria-hidden="true">
            {copy[locale].gate.sealMain}
          </span>
        </article>

        <p className="pass-saved-note">{t.savedNote}</p>
        <div className="pass-actions">
          <button type="button" className="btn btn--gold" onClick={startEdit}>
            {t.edit}
          </button>
          <button type="button" className="btn btn--ghost" onClick={removeReply}>
            {t.remove}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="rsvp-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className={`field${errors.name ? ' has-error' : ''}`}>
        <label htmlFor="rsvp-name">
          {t.nameLabel}
          <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          ref={nameRef}
          id="rsvp-name"
          name="name"
          type="text"
          value={form.name}
          onChange={(event) => {
            setForm((current) => ({ ...current, name: event.target.value }));
            clearError('name');
          }}
          placeholder={t.namePlaceholder}
          autoComplete="name"
          maxLength={80}
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'rsvp-name-error' : undefined}
        />
        {errors.name ? (
          <p className="field-error" id="rsvp-name-error" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <fieldset
        className={`field fieldset${errors.attend ? ' has-error' : ''}`}
        aria-describedby={errors.attend ? 'rsvp-attend-error' : undefined}
      >
        <legend>
          {t.attendLabel}
          <span className="req" aria-hidden="true">*</span>
        </legend>
        <div className="choice-grid">
          <label className={`choice-card${form.attending === 'yes' ? ' is-selected' : ''}`}>
            <input
              type="radio"
              name="attending"
              value="yes"
              checked={form.attending === 'yes'}
              aria-invalid={Boolean(errors.attend)}
              onChange={() => {
                setForm((current) => ({ ...current, attending: 'yes' }));
                clearError('attend');
              }}
            />
            <span className="choice-dot" aria-hidden="true" />
            <span className="choice-copy">
              <span className="choice-title">{t.attendYes}</span>
              <span className="choice-note">{t.attendYesNote}</span>
            </span>
          </label>
          <label className={`choice-card${form.attending === 'no' ? ' is-selected' : ''}`}>
            <input
              type="radio"
              name="attending"
              value="no"
              checked={form.attending === 'no'}
              aria-invalid={Boolean(errors.attend)}
              onChange={() => {
                setForm((current) => ({ ...current, attending: 'no' }));
                clearError('attend');
                clearError('events');
              }}
            />
            <span className="choice-dot" aria-hidden="true" />
            <span className="choice-copy">
              <span className="choice-title">{t.attendNo}</span>
              <span className="choice-note">{t.attendNoNote}</span>
            </span>
          </label>
        </div>
        {errors.attend ? (
          <p className="field-error" id="rsvp-attend-error" role="alert">
            {errors.attend}
          </p>
        ) : null}
      </fieldset>

      {form.attending === 'yes' ? (
        <div className="rsvp-conditional">
          <div className="field">
            <span className="field-label" id="rsvp-guests-label">
              {t.guestsLabel}
            </span>
            <div className="stepper-row">
              <div className="stepper" role="group" aria-labelledby="rsvp-guests-label">
                <button
                  type="button"
                  onClick={() => setForm((current) => ({ ...current, guests: Math.max(1, current.guests - 1) }))}
                  disabled={form.guests <= 1}
                  aria-label={t.decrease}
                >
                  −
                </button>
                <output aria-live="polite">{localizeDigits(form.guests, locale)}</output>
                <button
                  type="button"
                  onClick={() => setForm((current) => ({ ...current, guests: Math.min(6, current.guests + 1) }))}
                  disabled={form.guests >= 6}
                  aria-label={t.increase}
                >
                  +
                </button>
              </div>
              <span className="field-help">{t.guestsNote}</span>
            </div>
          </div>

          <fieldset
            className={`field fieldset${errors.events ? ' has-error' : ''}`}
            aria-describedby={errors.events ? 'rsvp-events-error' : undefined}
          >
            <legend>{t.eventsLabel}</legend>
            <div className="event-checks">
              {EVENT_IDS.map((id) => {
                const item = getEvent(locale, id);
                const checked = form.events.includes(id);
                return (
                  <label key={id} className={`check-card${checked ? ' is-checked' : ''}`}>
                    <input
                      type="checkbox"
                      name="events"
                      value={id}
                      checked={checked}
                      aria-invalid={Boolean(errors.events)}
                      onChange={() => toggleEvent(id)}
                    />
                    <span className="check-box" aria-hidden="true">
                      <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8.5l3.2 3L13 4.5" />
                      </svg>
                    </span>
                    <span className="check-copy">
                      <span className="check-name">{item.name}</span>
                      <span className="check-date">{item.shortDate}</span>
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.events ? (
              <p className="field-error" id="rsvp-events-error" role="alert">
                {errors.events}
              </p>
            ) : null}
          </fieldset>

          <fieldset className="field fieldset">
            <legend>{t.mealLabel}</legend>
            <div className="meal-grid">
              {MEALS.map((meal) => (
                <label
                  key={meal}
                  className={`choice-card choice-card--small${form.meal === meal ? ' is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="meal"
                    value={meal}
                    checked={form.meal === meal}
                    onChange={() => setForm((current) => ({ ...current, meal }))}
                  />
                  <span className="choice-dot" aria-hidden="true" />
                  <span className="choice-copy">
                    <span className="choice-title">
                      {meal === 'amish' ? t.mealAmish : t.mealNiramish}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="rsvp-note">{t.noteLabel}</label>
        <textarea
          id="rsvp-note"
          name="note"
          rows={3}
          value={form.note}
          onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))}
          placeholder={t.notePlaceholder}
          maxLength={400}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn--gold btn--submit">
          {t.submit}
          <span aria-hidden="true">✦</span>
        </button>
        {editing && saved ? (
          <button type="button" className="btn btn--ghost" onClick={cancelEdit}>
            {t.cancel}
          </button>
        ) : null}
      </div>
      <p className="form-required">
        <span aria-hidden="true">*</span> {t.requiredMark}
      </p>
    </form>
  );
}
