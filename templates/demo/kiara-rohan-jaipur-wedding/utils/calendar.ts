export function downloadJaipurIcs({
  title,
  description,
  location,
  isoStart,
  isoEnd,
  filename,
}: {
  title: string;
  description: string;
  location: string;
  isoStart: string;
  isoEnd: string;
  filename: string;
}) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kiara & Rohan//A Postcard From Jaipur//EN',
    'BEGIN:VEVENT',
    `UID:${filename}-2027@postcardfromjaipur.in`,
    'DTSTAMP:20260101T000000Z',
    `DTSTART;TZID=Asia/Kolkata:${isoStart}`,
    `DTEND;TZID=Asia/Kolkata:${isoEnd}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
