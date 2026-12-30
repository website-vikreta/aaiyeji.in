import { journalData, type CelebrationSpread } from "@/data/wedding";

export function downloadJournalICS(ev: CelebrationSpread) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aaiyeji//The Modern Indian Art Journal//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${ev.id}-tara-ishaan@aaiyeji`,
    "DTSTAMP:20261222T070000Z",
    `DTSTART:${ev.isoStart}`,
    `DTEND:${ev.isoEnd}`,
    `SUMMARY:${ev.title} · ${journalData.couple.bride} & ${journalData.couple.groom}`,
    `LOCATION:${ev.venue}, ${journalData.details.venueName}, ${journalData.details.address}`,
    `DESCRIPTION:${ev.description} Dress code: ${ev.dressCode}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${ev.id}-tara-ishaan.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
