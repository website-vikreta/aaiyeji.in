import { weddingData, type EventChapter } from "@/data/wedding";

export function downloadChapterICS(event: EventChapter) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aaiyeji//The Cinematic Indian Fairytale//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-rhea-kabir@aaiyeji`,
    "DTSTAMP:20261222T063000Z",
    `DTSTART:${event.isoStart}`,
    `DTEND:${event.isoEnd}`,
    `SUMMARY:${event.title} · ${weddingData.couple.bride} & ${weddingData.couple.groom}`,
    `LOCATION:${event.venue}, ${weddingData.venue.name}, ${weddingData.venue.address}`,
    `DESCRIPTION:${event.description} Dress Code: ${event.dressCode}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}-${weddingData.couple.bride.toLowerCase()}-${weddingData.couple.groom.toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
