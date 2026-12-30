'use client';

import React, { useEffect, useState } from 'react';
import { CalendarPlus, CheckCircle2, Send } from 'lucide-react';
import {
  createIcsContent,
  downloadIcsFile,
  EventItem,
  Lang,
  toGurmukhiDigits,
  WeddingDictionary,
} from '@/data/wedding';

interface RsvpFormProps {
  defaultGuestName?: string;
  lang: Lang;
  copy: WeddingDictionary['rsvp'];
  events: EventItem[];
  onWishAdded?: (wish: { name: string; text: string }) => void;
}

// TODO: Connect Supabase or Google Sheets webhook to persist live RSVP submissions.
export default function RsvpForm({
  defaultGuestName = '',
  lang,
  copy,
  events,
  onWishAdded,
}: RsvpFormProps) {
  const [name, setName] = useState(defaultGuestName);
  const [guests, setGuests] = useState('2');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['anand-karaj', 'reception']);
  const [dietary, setDietary] = useState(copy.dietOptions[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultGuestName) setName(defaultGuestName);
  }, [defaultGuestName]);

  useEffect(() => {
    setDietary(copy.dietOptions[0]);
  }, [copy.dietOptions]);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(copy.validationError);
      return;
    }
    setError('');
    if (note.trim() && onWishAdded) {
      onWishAdded({ name: name.trim(), text: note.trim() });
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-6 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-emerald mx-auto" />
        <h3
          className={`text-2xl sm:text-3xl text-maroon font-semibold ${
            lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
          }`}
        >
          {copy.successMessage}
        </h3>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() =>
              downloadIcsFile('simran-arjun-all-events.ics', createIcsContent(events))
            }
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald text-cream text-xs"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            {copy.addAllToCalendar}
          </button>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-5 py-2 rounded-full border border-gold text-maroon text-xs"
          >
            {copy.editButton}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
      {error && (
        <p role="alert" className="text-xs text-rani bg-blush/80 px-3.5 py-2 rounded-xl">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="sm:col-span-2">
          <label htmlFor="rsvp-name" className="block text-xs text-maroon/85 mb-1">
            {copy.nameLabel}
          </label>
          <input
            id="rsvp-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            className="w-full rounded-xl border border-gold/60 bg-cream/80 px-3.5 py-2.5 text-sm text-maroon focus:outline-none focus:ring-2 focus:ring-marigold"
          />
        </div>
        <div>
          <label htmlFor="rsvp-guests" className="block text-xs text-maroon/85 mb-1">
            {copy.guestsLabel}
          </label>
          <select
            id="rsvp-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full rounded-xl border border-gold/60 bg-cream/80 px-3 py-2.5 text-sm text-maroon focus:outline-none focus:ring-2 focus:ring-marigold"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={String(n)}>
                {lang === 'pa' ? toGurmukhiDigits(n) : n}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="block text-xs text-maroon/85 mb-2">{copy.eventsLabel}</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {events.map((ev) => {
            const active = selectedEvents.includes(ev.id);
            return (
              <label
                key={ev.id}
                className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs cursor-pointer transition-colors ${
                  active
                    ? 'border-rani bg-blush/70 text-maroon font-medium'
                    : 'border-gold/40 bg-cream/65 text-maroon/80'
                }`}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleEvent(ev.id)}
                  className="accent-rani"
                />
                <span>{ev.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="rsvp-diet" className="block text-xs text-maroon/85 mb-1">
          {copy.dietLabel}
        </label>
        <select
          id="rsvp-diet"
          value={dietary}
          onChange={(e) => setDietary(e.target.value)}
          className="w-full rounded-xl border border-gold/60 bg-cream/80 px-3 py-2.5 text-sm text-maroon focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          {copy.dietOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="rsvp-note" className="block text-xs text-maroon/85 mb-1">
          {copy.noteLabel}
        </label>
        <textarea
          id="rsvp-note"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={copy.notePlaceholder}
          className="w-full rounded-xl border border-gold/60 bg-cream/80 px-3.5 py-2 text-sm text-maroon focus:outline-none focus:ring-2 focus:ring-marigold"
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-rani text-cream text-xs hover:bg-magenta transition-colors shadow-md"
        >
          <Send className="w-3.5 h-3.5" />
          {copy.submitButton}
        </button>
        <button
          type="button"
          onClick={() =>
            downloadIcsFile('simran-arjun-all-events.ics', createIcsContent(events))
          }
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-emerald text-emerald text-xs hover:bg-emerald hover:text-cream transition-colors"
        >
          <CalendarPlus className="w-3.5 h-3.5" />
          {copy.addAllToCalendar}
        </button>
      </div>
    </form>
  );
}
