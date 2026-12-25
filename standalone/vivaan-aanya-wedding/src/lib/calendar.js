const pad = (value) => String(value).padStart(2, '0')

const escapeIcs = (value = '') =>
  String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')

const nowStamp = () => {
  const now = new Date()
  return `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(
    now.getUTCHours(),
  )}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`
}

const eventBlock = (event) => {
  const start = event.calendar?.startUtc
  const end = event.calendar?.endUtc
  if (!start || !end) return ''
  return [
    'BEGIN:VEVENT',
    `UID:${event.id}-vivaan-aanya-2027@aaiyeji.in`,
    `DTSTAMP:${nowStamp()}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcs(event.name)}`,
    `LOCATION:${escapeIcs(event.calendar.location || event.venue || '')}`,
    `DESCRIPTION:${escapeIcs(event.note || '')}`,
    'END:VEVENT',
  ].join('\r\n')
}

export function buildIcs(events, filename = 'vivaan-aanya-wedding.ics') {
  const list = Array.isArray(events) ? events : [events]
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aaiyeji//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...list.map(eventBlock),
    'END:VCALENDAR',
  ].join('\r\n')

  return { body, filename }
}

export function downloadIcs(events, filename) {
  if (typeof window === 'undefined') return
  const { body, filename: safeName } = buildIcs(events, filename)
  const blob = new Blob([body], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = safeName
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1200)
}

export function buildWhatsAppLink({ phone, name, attending, guests, note }) {
  const lines = [
    `Hello Vivaan & Aanya! This is ${name || 'your guest'}.`,
    attending === 'yes'
      ? `I would love to attend the wedding. Guests: ${guests}.`
      : 'I am unable to join you, but I am sending so much love and every blessing.',
  ]
  if (note) lines.push(`A note: ${note}`)
  const text = encodeURIComponent(lines.join('\n'))
  const digits = String(phone || '').replace(/[^\d]/g, '')
  return `https://wa.me/${digits}?text=${text}`
}
