import {
  fullEventTitle,
  wedding,
  type WeddingEvent,
} from "@/lib/wedding";

function utcStamp(iso: string): string {
  return new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

function escapeICS(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function foldLine(line: string): string {
  if (line.length <= 74) return line;
  const chunks: string[] = [];
  let rest = line;
  while (rest.length > 74) {
    chunks.push(rest.slice(0, 74));
    rest = rest.slice(74);
  }
  chunks.push(rest);
  return chunks.join("\r\n ");
}

function buildEvent(event: WeddingEvent): string[] {
  const venue = `${event.venue}, ${wedding.venue.city}`;
  const description = [
    event.note,
    event.highlight,
    `Dress code: ${event.dressCode}`,
    `With love, ${wedding.hosts}.`,
    `${wedding.hashtag}`,
  ]
    .filter(Boolean)
    .join("\n");

  return [
    "BEGIN:VEVENT",
    `UID:${event.id}-${wedding.groom.name.toLowerCase()}-${wedding.bride.name.toLowerCase()}@aayeji.in`,
    `DTSTAMP:${utcStamp(new Date().toISOString())}`,
    `DTSTART:${utcStamp(event.start)}`,
    `DTEND:${utcStamp(event.end)}`,
    foldLine(`SUMMARY:${escapeICS(fullEventTitle(event))}`),
    foldLine(`LOCATION:${escapeICS(venue)}`),
    foldLine(`DESCRIPTION:${escapeICS(description)}`),
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeICS(`${event.name} begins in two hours`)}`,
    "END:VALARM",
    "END:VEVENT",
  ];
}

export function buildICS(events: readonly WeddingEvent[] = wedding.events): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aayeji Weddings//Signature Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-TIMEZONE:Asia/Kolkata",
    `X-WR-CALNAME:${escapeICS(`${wedding.groom.name} & ${wedding.bride.name} — Wedding Celebrations`)}`,
    ...events.flatMap(buildEvent),
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export function downloadCalendar(events: readonly WeddingEvent[] = wedding.events): void {
  const blob = new Blob([buildICS(events)], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${wedding.groom.name}-${wedding.bride.name}-Wedding.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
