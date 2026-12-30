import { railwayData, type StationStop } from "@/data/railway";

export function downloadStationICS(st: StationStop) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aaiyeji//The Indian Railway Love Express//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${st.id}-love-express@aaiyeji`,
    "DTSTAMP:20261223T120000Z",
    `DTSTART:${st.isoStart}`,
    `DTEND:${st.isoEnd}`,
    `SUMMARY:${st.title} (${st.stopNo}) — ${railwayData.couple.groom} & ${railwayData.couple.bride}`,
    `LOCATION:${st.venue}, ${railwayData.destination.venue}, ${railwayData.destination.address}`,
    `DESCRIPTION:${st.description} Dress code: ${st.dressCode}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${st.id}-love-express.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
