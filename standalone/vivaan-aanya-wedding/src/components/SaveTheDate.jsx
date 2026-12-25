import { primaryCalendarEvent, wedding } from '../data/wedding'
import { downloadIcs } from '../lib/calendar'
import { BotanicalRing, Divider } from './Ornaments'

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4M8 13h3M13 13h3M8 17h3" strokeLinecap="round" />
    </svg>
  )
}

export default function SaveTheDate({ onShare }) {
  const addAll = () => downloadIcs(wedding.events, 'vivaan-aanya-celebrations.ics')

  return (
    <section className="save-date" aria-label="Save the date">
      <BotanicalRing className="save-ring" />
      <div className="section-inner save-inner reveal">
        <div className="save-copy">
          <span className="eyebrow light">Save the date</span>
          <p className="save-date-text">Saturday, 19 June 2027</p>
          <p className="save-venue">Euridge Manor · Chippenham · The Cotswolds</p>
          <Divider className="divider-light" />
          <p className="save-note">
            Ceremony at half past four
            <span>Kindly reply by {wedding.rsvp.deadline}</span>
          </p>
        </div>

        <div className="save-medallion" aria-hidden="true">
          <span className="medallion-top">Saturday</span>
          <span className="medallion-day">19</span>
          <span className="medallion-month">June 2027</span>
          <span className="medallion-roman">XIX · VI · MMXXVII</span>
        </div>

        <div className="save-actions">
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => downloadIcs([primaryCalendarEvent], 'vivaan-aanya-wedding.ics')}
          >
            <CalendarIcon />
            Add to calendar
          </button>
          <button type="button" className="btn btn-ghost" onClick={onShare}>
            Share the invitation
          </button>
          <button type="button" className="save-all" onClick={addAll}>
            Add all three celebrations <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  )
}
