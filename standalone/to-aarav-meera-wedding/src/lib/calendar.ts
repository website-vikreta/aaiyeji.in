import { WEDDING_CONFIG } from "@/config/wedding";

export function buildGoogleCalendarUrl(
  title: string = `${WEDDING_CONFIG.couple.displayNames} — Wedding Celebration`,
  startUtc: string = WEDDING_CONFIG.date.calendarStartUtc,
  endUtc: string = WEDDING_CONFIG.date.calendarEndUtc,
  details: string = WEDDING_CONFIG.opening.invitationLine,
  location: string = `${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.addressLine1}, ${WEDDING_CONFIG.venue.addressLine2}`
): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${startUtc}/${endUtc}`,
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadWeddingIcs(): void {
  const esc = (v: string) =>
    v.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aaiyeji//The Celebration Begins//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:aarav-meera-20270215@aaiyeji.example",
    "DTSTAMP:20261208T000000Z",
    `DTSTART:${WEDDING_CONFIG.date.calendarStartUtc}`,
    `DTEND:${WEDDING_CONFIG.date.calendarEndUtc}`,
    `SUMMARY:${esc(`${WEDDING_CONFIG.couple.displayNames} — Wedding Celebration`)}`,
    `DESCRIPTION:${esc(WEDDING_CONFIG.opening.invitationLine)}`,
    `LOCATION:${esc(`${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.addressLine1}, ${WEDDING_CONFIG.venue.addressLine2}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Aarav-and-Meera-Jaipur-2027.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
