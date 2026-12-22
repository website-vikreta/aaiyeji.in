/**
 * Generates and downloads a standard .ics calendar invite for any wedding function.
 */
const EVENT_TIMES = {
  mehendi: { start: '20270125T103000Z', end: '20270125T133000Z' },
  sangeet: { start: '20270126T123000Z', end: '20270126T163000Z' },
  haldi: { start: '20270127T043000Z', end: '20270127T073000Z' },
  wedding: { start: '20270127T103000Z', end: '20270127T163000Z' },
};

export function downloadEventCalendar(event, title) {
  const times = EVENT_TIMES[event.id] || EVENT_TIMES.wedding;
  const location = `${event.venueEn}, ${event.addressEn.replace(/\n/g, ' ')}`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sakshi & Nikhil Wedding//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@sakshi-nikhil-wedding`,
    `DTSTART:${times.start}`,
    `DTEND:${times.end}`,
    `SUMMARY:Sakshi & Nikhil — ${title}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${event.descriptionEn || 'Wedding celebration of Sakshi Jain & Nikhil Jain in Gwalior.'}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sakshi-nikhil-${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
