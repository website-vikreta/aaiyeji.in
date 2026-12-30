import type { WeddingEvent } from "@/data/wedding";
import { weddingConfig } from "@/data/wedding";

export function downloadEventICS(event: WeddingEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aaiyeji//Royal Garden Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-${weddingConfig.invitation.hashtag.replace("#", "")}@aaiyeji`,
    `DTSTAMP:20261222T060000Z`,
    `DTSTART:${event.isoStart}`,
    `DTEND:${event.isoEnd}`,
    `SUMMARY:${event.title} · ${weddingConfig.couple.bride} & ${weddingConfig.couple.groom}`,
    `LOCATION:${event.venue}, ${weddingConfig.venue.name}, ${weddingConfig.venue.address}`,
    `DESCRIPTION:${event.description.replace(/\n/g, " ")} Dress Code: ${event.dressCode}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}-${weddingConfig.couple.bride.toLowerCase()}-${weddingConfig.couple.groom.toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
