'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  copy,
  EVENT_ORDER,
  formatGuests,
  formatTemplate,
  googleCalendarUrl,
  STORAGE_KEY,
  type EventId,
  type Locale,
} from '@/lib/content';
import { Icon } from '@/components/Icons';
import { AlponaCorner } from '@/components/Ornaments';

type Attendance = 'yes' | 'no';
type Meal = 'veg' | 'nonveg';

interface RsvpData {
  name: string;
  attending: Attendance;
  guests: number;
  events: EventId[];
  meal: Meal;
  message: string;
}

interface FormErrors {
  name?: boolean;
  events?: boolean;
}

const EMPTY_FORM: RsvpData = {
  name: '',
  attending: 'yes',
  guests: 1,
  events: ['wedding'],
  meal: 'nonveg',
  message: '',
};

const isEventId = (value: unknown): value is EventId =>
  typeof value === 'string' && (EVENT_ORDER as string[]).includes(value);

function parseStored(raw: string): RsvpData | null {
  try {
    const value = JSON.parse(raw) as Partial<RsvpData> | null;
    if (!value || typeof value !== 'object') return null;
    const name = typeof value.name === 'string' ? value.name.trim().slice(0, 80) : '';
    if (!name) return null;
    const attending: Attendance = value.attending === 'no' ? 'no' : 'yes';
    const guests = [1, 2, 3, 4, 5].includes(Number(value.guests)) ? Number(value.guests) : 1;
    const events = Array.isArray(value.events)
      ? EVENT_ORDER.filter((id) => (value.events as unknown[]).includes(id))
      : [];
    const meal: Meal = value.meal === 'veg' ? 'veg' : 'nonveg';
    const message = typeof value.message === 'string' ? value.message.slice(0, 240) : '';
    if (attending === 'yes' && events.length === 0) return null;
    return { name, attending, guests, events, meal, message };
  } catch {
    return null;
  }
}

export default function RsvpForm({ locale }: { locale: Locale }) {
  const section = copy[locale].rsvp;
  const tF = section.form;
  const tS = section.success;
  const eventsCopy = copy[locale].events.items;

  const [form, setForm] = useState<RsvpData>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stored: RsvpData | null = null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) stored = parseStored(raw);
    } catch {
      stored = null;
    }
    if (stored) {
      setForm(stored);
      setSubmitted(true);
    }
  }, []);

  const update = (patch: Partial<RsvpData>) => {
    setForm((previous) => ({ ...previous, ...patch }));
  };

  const handleName = (value: string) => {
    update({ name: value });
    if (errors.name && value.trim().length > 0) {
      setErrors((previous) => ({ ...previous, name: false }));
    }
  };

  const handleAttending = (attending: Attendance) => {
    update({ attending });
    if (attending === 'no' && errors.events) {
      setErrors((previous) => ({ ...previous, events: false }));
    }
  };

  const toggleEvent = (id: EventId) => {
    setForm((previous) => {
      const exists = previous.events.includes(id);
      const nextEvents = exists ? previous.events.filter((item) => item !== id) : [...previous.events, id];
      if (errors.events && nextEvents.length > 0) {
        setErrors((current) => ({ ...current, events: false }));
      }
      return { ...previous, events: nextEvents };
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nameOk = form.name.trim().length > 0;
    const eventsOk = form.attending === 'no' || form.events.length > 0;

    if (!nameOk || !eventsOk) {
      setErrors({ name: !nameOk, events: !eventsOk });
      if (!nameOk) {
        nameRef.current?.focus();
      } else {
        const firstEvent = document.getElementById('rsvp-event-holud') as HTMLInputElement | null;
        firstEvent?.focus();
      }
      return;
    }

    const data: RsvpData = {
      ...form,
      name: form.name.trim().replace(/\s+/g, ' ').slice(0, 80),
      message: form.message.trim().slice(0, 240),
    };

    setForm(data);
    setErrors({});
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* Storage unavailable, the response still works for this visit. */
    }
    setSubmitted(true);
    window.setTimeout(() => successRef.current?.focus(), 60);
  };

  const editResponse = () => {
    setSubmitted(false);
    window.setTimeout(() => nameRef.current?.focus(), 60);
  };

  if (submitted) {
    const attending = form.attending === 'yes';
    const title = formatTemplate(attending ? tS.yesTitle : tS.noTitle, { name: form.name });
    const selectedEvents = EVENT_ORDER.filter((id) => form.events.includes(id));

    return (
      <div className="rsvp-card rsvp-card--success">
        <AlponaCorner className="rsvp-corner rsvp-corner-tr" />
        <div className="rsvp-success" ref={successRef} tabIndex={-1}>
          <div className="success-top">
            <span className="success-seal" aria-hidden="true">
              <Icon name="check" size={26} />
            </span>
            <p className="eyebrow rsvp-success-eyebrow">{tS.eyebrow}</p>
            <h3 className="success-title">{title}</h3>
            <p className="success-body">{attending ? tS.yesBody : tS.noBody}</p>
          </div>

          {attending ? (
            <div className="guest-pass">
              <div className="guest-pass-head">
                <span className="guest-pass-label">{tS.passLabel}</span>
                <span className="guest-pass-no">{tS.passNo}</span>
              </div>
              <p className="guest-pass-name">{form.name}</p>
              <div className="guest-pass-meta">
                <div>
                  <span>{tS.guestsLabel}</span>
                  <strong>{formatGuests(form.guests, locale)}</strong>
                </div>
                <div>
                  <span>{tS.mealLabel}</span>
                  <strong>{form.meal === 'veg' ? tF.mealVeg : tF.mealNonVeg}</strong>
                </div>
              </div>
              <div className="guest-pass-events">
                <span className="guest-pass-sublabel">{tS.eventsLabel}</span>
                <div className="guest-pass-chips">
                  {selectedEvents.map((id) => (
                    <span key={id}>{eventsCopy[id].title}</span>
                  ))}
                </div>
              </div>
              {form.message ? (
                <div className="guest-pass-blessing">
                  <span className="guest-pass-sublabel">{tS.blessingLabel}</span>
                  <blockquote>“{form.message}”</blockquote>
                </div>
              ) : null}
              <div className="guest-pass-foot">
                <Icon name="calendar" size={16} />
                <span>{tS.dateLine}</span>
              </div>
            </div>
          ) : form.message ? (
            <div className="blessing-card">
              <span className="guest-pass-sublabel">{tS.blessingLabel}</span>
              <blockquote>“{form.message}”</blockquote>
              <footer>{form.name}</footer>
            </div>
          ) : null}

          <div className="success-actions">
            {attending ? (
              <a
                className="btn btn-primary"
                href={googleCalendarUrl('wedding', locale)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="calendar" size={18} />
                {tS.addCalendar}
              </a>
            ) : null}
            <button type="button" className="btn btn-outline" onClick={editResponse}>
              <Icon name="edit" size={17} />
              {tS.edit}
            </button>
          </div>
          <p className="success-note">{tS.savedNote}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rsvp-card">
      <AlponaCorner className="rsvp-corner rsvp-corner-tr" />
      <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label className="field-label" htmlFor="rsvp-name">
            {tF.nameLabel}
          </label>
          <input
            ref={nameRef}
            id="rsvp-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            className={`field-input${errors.name ? ' has-error' : ''}`}
            placeholder={tF.namePlaceholder}
            value={form.name}
            onChange={(event) => handleName(event.target.value)}
            aria-required="true"
            aria-invalid={errors.name || undefined}
            aria-describedby={errors.name ? 'rsvp-name-error' : undefined}
          />
          {errors.name ? (
            <p className="field-error" id="rsvp-name-error" role="alert">
              <Icon name="alert" size={15} />
              {tF.nameError}
            </p>
          ) : null}
        </div>

        <fieldset className="field fieldset">
          <legend className="field-label">{tF.attendingLegend}</legend>
          <div className="attend-options">
            <label className="choice-card">
              <input
                type="radio"
                name="attending"
                value="yes"
                checked={form.attending === 'yes'}
                onChange={() => handleAttending('yes')}
              />
              <span className="choice-card-ui">
                <span className="choice-radio" aria-hidden="true" />
                <span className="choice-copy">
                  <strong>{tF.attendYes}</strong>
                  <small>{tF.attendYesHint}</small>
                </span>
              </span>
            </label>
            <label className="choice-card">
              <input
                type="radio"
                name="attending"
                value="no"
                checked={form.attending === 'no'}
                onChange={() => handleAttending('no')}
              />
              <span className="choice-card-ui">
                <span className="choice-radio" aria-hidden="true" />
                <span className="choice-copy">
                  <strong>{tF.attendNo}</strong>
                  <small>{tF.attendNoHint}</small>
                </span>
              </span>
            </label>
          </div>
        </fieldset>

        {form.attending === 'yes' ? (
          <div className="rsvp-conditional">
            <div className="form-row">
              <div className="field">
                <label className="field-label" htmlFor="rsvp-guests">
                  {tF.guestsLabel}
                </label>
                <div className="select-wrap">
                  <select
                    id="rsvp-guests"
                    name="guests"
                    className="field-input field-select"
                    value={form.guests}
                    onChange={(event) => update({ guests: Number(event.target.value) })}
                  >
                    {[1, 2, 3, 4, 5].map((count) => (
                      <option key={count} value={count}>
                        {formatGuests(count, locale)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset className="field fieldset">
                <legend className="field-label">{tF.mealLegend}</legend>
                <div className="meal-options">
                  <label className="pill-choice">
                    <input
                      type="radio"
                      name="meal"
                      value="nonveg"
                      checked={form.meal === 'nonveg'}
                      onChange={() => update({ meal: 'nonveg' })}
                    />
                    <span>{tF.mealNonVeg}</span>
                  </label>
                  <label className="pill-choice">
                    <input
                      type="radio"
                      name="meal"
                      value="veg"
                      checked={form.meal === 'veg'}
                      onChange={() => update({ meal: 'veg' })}
                    />
                    <span>{tF.mealVeg}</span>
                  </label>
                </div>
              </fieldset>
            </div>

            <fieldset
              className={`field fieldset${errors.events ? ' has-error' : ''}`}
              aria-describedby={errors.events ? 'rsvp-events-error' : undefined}
            >
              <legend className="field-label">{tF.eventsLegend}</legend>
              <div className="event-chips">
                {EVENT_ORDER.map((id) => {
                  const checked = form.events.includes(id);
                  return (
                    <label key={id} className={`event-chip${checked ? ' is-checked' : ''}`}>
                      <input
                        id={`rsvp-event-${id}`}
                        type="checkbox"
                        name="events"
                        value={id}
                        checked={checked}
                        onChange={() => toggleEvent(id)}
                      />
                      <span className="event-chip-box" aria-hidden="true">
                        {checked ? <Icon name="check" size={13} /> : null}
                      </span>
                      <span>{eventsCopy[id].title}</span>
                    </label>
                  );
                })}
              </div>
              {errors.events ? (
                <p className="field-error" id="rsvp-events-error" role="alert">
                  <Icon name="alert" size={15} />
                  {tF.eventsError}
                </p>
              ) : null}
            </fieldset>
          </div>
        ) : null}

        <div className="field">
          <label className="field-label" htmlFor="rsvp-message">
            {tF.messageLabel}
          </label>
          <textarea
            id="rsvp-message"
            name="message"
            rows={3}
            maxLength={240}
            className="field-input field-textarea"
            placeholder={tF.messagePlaceholder}
            value={form.message}
            onChange={(event) => update({ message: event.target.value })}
          />
        </div>

        <button type="submit" className="btn btn-primary rsvp-submit">
          <Icon name="heart" size={18} />
          {tF.submit}
        </button>
        <p className="rsvp-privacy">
          <Icon name="check" size={14} />
          <span>{tF.privacy}</span>
        </p>
      </form>
    </div>
  );
}
