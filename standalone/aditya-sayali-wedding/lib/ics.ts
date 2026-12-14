import { INVITE_CONFIG, type Lang } from "@/content/invite.config";

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function downloadWeddingIcs(lang: Lang): void {
  const { calendarEvent, venue } = INVITE_CONFIG;
  const location = `${venue.name[lang]}, ${venue.address[lang]}`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aaiyeji//Puneri Wedding Invite//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${calendarEvent.uid}`,
    `DTSTAMP:${calendarEvent.startIso}`,
    `DTSTART:${calendarEvent.startIso}`,
    `DTEND:${calendarEvent.endIso}`,
    `SUMMARY:${escapeIcs(calendarEvent.summary[lang])}`,
    `DESCRIPTION:${escapeIcs(calendarEvent.description[lang])}`,
    `LOCATION:${escapeIcs(location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([lines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "aditya-sayali-wedding.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
