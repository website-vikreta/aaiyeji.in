import { WeddingEvent } from '../data/weddingData';

export function downloadEventIcs(event: WeddingEvent) {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aarohi & Arjun Wedding//Royal Heritage Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}-aarohi-arjun-2026@royalheritage.in`,
    `DTSTAMP:20260101T000000Z`,
    `DTSTART;TZID=Asia/Kolkata:${event.isoStart}`,
    `DTEND;TZID=Asia/Kolkata:${event.isoEnd}`,
    `SUMMARY:Aarohi & Arjun — ${event.title}`,
    `DESCRIPTION:${event.description} Attire: ${event.attire}`,
    `LOCATION:${event.venue}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `aarohi-arjun-${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
