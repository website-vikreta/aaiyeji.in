import { premiereData, type MovieChapter } from "@/data/wedding";

export function downloadPremiereICS(ev: MovieChapter) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aaiyeji Pictures//Bollywood Wedding Premiere//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${ev.id}-aarav-meera@aaiyeji`,
    "DTSTAMP:20261223T063000Z",
    `DTSTART:${ev.isoStart}`,
    `DTEND:${ev.isoEnd}`,
    `SUMMARY:${ev.title} (${ev.tagline}) · ${premiereData.couple.groom} & ${premiereData.couple.bride}`,
    `LOCATION:${ev.venue}, ${premiereData.venue.name}, ${premiereData.venue.address}`,
    `DESCRIPTION:${ev.description} Dress code: ${ev.dressCode}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${ev.id}-aarav-meera-premiere.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
