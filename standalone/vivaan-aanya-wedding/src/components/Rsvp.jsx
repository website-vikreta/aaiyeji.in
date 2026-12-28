import { useEffect, useState } from 'react'
import { wedding } from '../data/wedding'
import { buildWhatsAppLink } from '../lib/calendar'
import { BotanicalRing, Divider } from './Ornaments'
import PetalField from './PetalField'

const STORAGE_KEY = 'vivaan-aanya-rsvp-2027'

export default function Rsvp({ guest }) {
  const personalized = guest && guest !== wedding.guestDefault ? guest : ''
  const [form, setForm] = useState({ name: personalized, note: '' })
  const [attending, setAttending] = useState('yes')
  const [guests, setGuests] = useState(2)
  const [sent, setSent] = useState(false)
  const [saved, setSaved] = useState(false)
  const [nameError, setNameError] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const stored = JSON.parse(raw)
      if (!stored || typeof stored !== 'object') return
      if (typeof stored.name === 'string' && stored.name.trim()) {
        setForm((current) => ({ ...current, name: stored.name }))
      }
      if (typeof stored.note === 'string') {
        setForm((current) => ({ ...current, note: stored.note }))
      }
      if (stored.attending === 'no') setAttending('no')
      if (Number.isFinite(stored.guests)) setGuests(Math.min(6, Math.max(1, stored.guests)))
    } catch {
      /* storage can be unavailable in private mode */
    }
  }, [])

  const updateField = (field) => (event) => {
    if (field === 'name') setNameError(false)
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const submit = (event) => {
    event.preventDefault()
    const name = form.name.trim()
    if (!name) {
      setNameError(true)
      return
    }
    const payload = {
      name,
      attending,
      guests,
      note: form.note.trim(),
      savedAt: new Date().toISOString(),
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
      setSaved(true)
    } catch {
      setSaved(false)
    }
    setForm((current) => ({ ...current, name }))
    setSent(true)
  }

  const firstName = form.name.trim().split(/\s+/)[0] || 'dear one'
  const whatsappLink = buildWhatsAppLink({
    phone: wedding.rsvp.phone,
    name: form.name.trim(),
    attending,
    guests,
    note: form.note.trim(),
  })

  return (
    <section className="section rsvp" id="rsvp">
      <BotanicalRing className="rsvp-ring" />
      <PetalField count={7} className="rsvp-petals" />
      <div className="section-inner rsvp-grid">
        <div className="rsvp-copy reveal">
          <span className="eyebrow light">{wedding.copy.rsvp}</span>
          <h2 className="display">
            Will you join <em>us?</em>
          </h2>
          <p>
            Nothing would make our day more complete than celebrating it with you. Kindly let us know by{' '}
            <strong>{wedding.rsvp.deadline}</strong>.
          </p>

          <div className="rsvp-deadline">
            <span>Kindly reply by</span>
            <strong>{wedding.rsvp.deadline}</strong>
          </div>

          <Divider className="divider-light" />

          <div className="rsvp-seal" aria-hidden="true">
            <span>
              V <em>&amp;</em> A
            </span>
            <small>with love</small>
          </div>
          <p className="rsvp-signature">Vivaan &amp; Aanya</p>
        </div>

        <div className="rsvp-form-wrap reveal" style={{ '--d': '120ms' }}>
          {!sent ? (
            <form className="rsvp-form" onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="rsvp-name">Your name</label>
                <input
                  id="rsvp-name"
                  type="text"
                  placeholder="Full name"
                  autoComplete="name"
                  value={form.name}
                  onChange={updateField('name')}
                  aria-invalid={nameError}
                  aria-describedby={nameError ? 'rsvp-name-error' : undefined}
                />
                {nameError && (
                  <p className="field-error" id="rsvp-name-error">
                    Please tell us your name so we know who to expect.
                  </p>
                )}
              </div>

              <fieldset className="field choice-field">
                <legend>Will you join us?</legend>
                <div className="choice-grid">
                  <button
                    type="button"
                    className={`choice ${attending === 'yes' ? 'is-selected' : ''}`}
                    onClick={() => setAttending('yes')}
                    aria-pressed={attending === 'yes'}
                  >
                    <span className="choice-mark" aria-hidden="true">
                      ✺
                    </span>
                    <strong>Joyfully accepts</strong>
                    <small>We would not miss it</small>
                  </button>
                  <button
                    type="button"
                    className={`choice ${attending === 'no' ? 'is-selected' : ''}`}
                    onClick={() => setAttending('no')}
                    aria-pressed={attending === 'no'}
                  >
                    <span className="choice-mark" aria-hidden="true">
                      ✧
                    </span>
                    <strong>Sends blessings</strong>
                    <small>With you in spirit</small>
                  </button>
                </div>
              </fieldset>

              {attending === 'yes' && (
                <div className="field guests-field">
                  <div>
                    <label htmlFor="rsvp-guests">Guests</label>
                    <p className="field-hint">Including yourself</p>
                  </div>
                  <div className="stepper" aria-label="Number of guests">
                    <button
                      type="button"
                      onClick={() => setGuests((value) => Math.max(1, value - 1))}
                      aria-label="Remove a guest"
                    >
                      −
                    </button>
                    <span id="rsvp-guests" aria-live="polite">
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((value) => Math.min(6, value + 1))}
                      aria-label="Add a guest"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              <div className="field">
                <label htmlFor="rsvp-note">
                  A note for the couple <span>(optional)</span>
                </label>
                <textarea
                  id="rsvp-note"
                  rows="3"
                  placeholder="A song request, a blessing, or simply hello…"
                  value={form.note}
                  onChange={updateField('note')}
                />
              </div>

              <button type="submit" className="btn btn-gold btn-full">
                Send our reply
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <p className="form-footnote">
                {wedding.rsvp.note} No accounts, no emails, no spam, ever.
              </p>
            </form>
          ) : (
            <div className="rsvp-success" role="status">
              <span className="success-mark" aria-hidden="true">
                ✦
              </span>
              <p className="eyebrow">With gratitude</p>
              <h3>
                {attending === 'yes' ? `We'll see you there, ${firstName}.` : `Thank you, ${firstName}.`}
              </h3>
              <p>
                {attending === 'yes'
                  ? `A place at our table is saved for ${guests} ${guests === 1 ? 'guest' : 'guests'}. We cannot wait to celebrate with you.`
                  : 'Your love and blessings mean the world to us, we will carry them with us into this new chapter.'}
              </p>

              <div className="rsvp-summary">
                <span>{attending === 'yes' ? 'Joyfully attending' : 'Sending blessings'}</span>
                <span>{wedding.date.display}</span>
              </div>

              <a className="btn btn-gold btn-full" href={whatsappLink} target="_blank" rel="noreferrer">
                {wedding.copy.whatsapp}
                <span aria-hidden="true">↗</span>
              </a>
              <p className="form-footnote">
                {saved ? 'Your reply is saved on this device. ' : ''}
                Tap the button above to send it to us on WhatsApp.
              </p>
              <button type="button" className="text-link rsvp-edit" onClick={() => setSent(false)}>
                Edit reply
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
