import type { EventItem } from '../data/wedding'
import { wedding } from '../data/wedding'

const toGoogleDate = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export function googleCalendarUrl(event: EventItem) {
  const dates = `${toGoogleDate(event.start)}/${toGoogleDate(event.end)}`
  const details = [
    event.note,
    `Dress code: ${event.dress}`,
    `${wedding.couple.hashtag}`,
    `Invitation: ${wedding.couple.groomShort} & ${wedding.couple.brideShort}`,
  ].join('\n')

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.name} — ${wedding.couple.groomShort} & ${wedding.couple.brideShort}`,
    dates,
    details,
    location: event.venue,
    ctz: wedding.timezone,
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}
