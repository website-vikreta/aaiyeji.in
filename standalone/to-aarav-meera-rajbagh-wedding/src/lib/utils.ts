import { wedding } from '../config/wedding';

export function getGuestName(): string {
  try {
    const p = new URLSearchParams(window.location.search);
    const g = (p.get('guest') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    return g || wedding.copy.guestDefault;
  } catch {
    return wedding.copy.guestDefault;
  }
}

export function buildWhatsAppUrl(message: string, phone?: string): string {
  const text = encodeURIComponent(message);
  const clean = (phone || '').replace(/[^\d]/g, '');
  if (clean && !/^9+$/.test(clean) && clean.length >= 10) {
    return `https://wa.me/${clean}?text=${text}`;
  }
  return `https://wa.me/?text=${text}`;
}

export function formatForCalendarLocal(isoWithOffset: string): string {
  // Convert "2026-12-26T16:00:00+05:30" -> "20261226T160000"
  const m = isoWithOffset.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return '';
  return `${m[1]}${m[2]}${m[3]}T${m[4]}${m[5]}00`;
}

export function googleCalendarUrl(e: { name: string; start: string; end: string; venue: string; note: string }) {
  const dates = `${formatForCalendarLocal(e.start)}/${formatForCalendarLocal(e.end)}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${e.name} - ${wedding.couple.groomShort} & ${wedding.couple.brideShort}`,
    dates,
    details: `${e.note}\n\nVenue: ${e.venue}\nInvitation from: ${wedding.family.invitationFrom}`,
    location: e.venue,
    ctz: wedding.timezone,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcs(e: { id: string; name: string; start: string; end: string; venue: string; note: string }) {
  const uid = `${e.id}-${e.start}@aayeji-wedding`;
  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const dtStart = formatForCalendarLocal(e.start);
  const dtEnd = formatForCalendarLocal(e.end);
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aayeji.in//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=${wedding.timezone}:${dtStart}`,
    `DTEND;TZID=${wedding.timezone}:${dtEnd}`,
    `SUMMARY:${esc(`${e.name} - ${wedding.couple.groomShort} & ${wedding.couple.brideShort}`)}`,
    `DESCRIPTION:${esc(`${e.note}\nVenue: ${e.venue}\nInvitation from: ${wedding.family.invitationFrom}`)}`,
    `LOCATION:${esc(e.venue)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${e.id}-abhishek-rutika.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function isLowEndDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.matchMedia('(max-width: 520px)').matches;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency || 4;
  return reduced || (small && ((mem !== undefined && mem <= 4) || cores <= 4));
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
