import { asset } from './lib/asset.js'
import { useEffect, useRef, useState } from 'react'
import Gallery from './components/Gallery.jsx'
import { FlyingParrots, ParrotPerch } from './components/Parrot.jsx'

const WEDDING_DATE = new Date('2027-12-05T06:45:00+05:30')

const events = [
  {
    no: '01',
    kicker: 'A golden morning',
    photoCaption: 'Marigolds, turmeric & morning light',
    name: 'Nalangu & Haldi',
    date: 'Friday, 3 December 2027',
    time: '9:30 AM onwards',
    venue: 'The Quadrangle · Thanjavur Palace',
    attire: 'Turmeric yellows & ivory cottons',
    text: 'Turmeric, rosewater and the happy chaos of cousins. Come for the golden morning and stay for a feast served on banana leaf.',
    image: asset('/images/09-haldi-yellow-wall.webp'),
    alt: 'A sunlit turmeric-yellow courtyard with marigold garlands and brass bowls',
    position: '50% 88%',
    mini: asset('/images/05-haldi-marigold.webp'),
    miniAlt: 'A brass bowl filled with marigolds and haldi',
    map: 'https://www.google.com/maps/search/?api=1&query=Thanjavur+Palace+Thanjavur',
  },
  {
    no: '02',
    kicker: 'Henna, music & lantern light',
    photoCaption: 'Henna-warm hands & old songs',
    name: 'Mehendi & Sangeet',
    date: 'Saturday, 4 December 2027',
    time: '6:00 PM onwards',
    venue: 'The Cauvery Courtyard · Thanjavur',
    attire: 'Emerald silks & festive gold',
    text: 'An evening of henna, old Tamil songs and a dance floor that refuses to empty. Bring your requests and your dancing shoes.',
    image: asset('/images/04-mehendi-hands-lanterns.webp'),
    alt: 'Bridal mehendi hands resting on a tray of rose petals under hanging lanterns',
    position: '50% 76%',
    mini: asset('/images/08-sangeet-seating-bells.webp'),
    miniAlt: 'A sangeet seating corner beneath bougainvillea and hanging brass bells',
    map: 'https://www.google.com/maps/search/?api=1&query=Cauvery+Courtyard+Thanjavur',
  },
  {
    no: '03',
    kicker: 'The sacred hour',
    photoCaption: 'First light, sacred fire',
    name: 'Muhurtham',
    date: 'Sunday, 5 December 2027',
    time: '6:45 AM · auspicious hour',
    venue: 'Sri Brihadeeswarar Temple Mandapam · Thanjavur',
    attire: 'Kanjeevaram silks & temple gold',
    text: 'Nadaswaram at first light, sacred chants, and the tying of the thirumangalyam beneath the great tower. The beginning of our forever.',
    image: asset('/images/10-wedding-havan-mandap.webp'),
    alt: 'A flower-lined wedding mandap with a sacred fire and rose-petal aisle',
    position: '50% 58%',
    map: 'https://www.google.com/maps/search/?api=1&query=Sri+Brihadeeswarar+Temple+Thanjavur',
  },
  {
    no: '04',
    kicker: 'An evening of gold',
    photoCaption: 'Chandeliers, roses & a last dance',
    name: 'Reception',
    date: 'Sunday, 5 December 2027',
    time: '7:00 PM onwards',
    venue: 'The Sangam Hall · Thanjavur',
    attire: 'Evening silks & formal',
    text: 'A starlit dinner, the Cauvery breeze, and one last celebration with the people who made us. Let us raise a glass together.',
    image: asset('/images/11-reception-sofa-chandeliers.webp'),
    alt: 'A gold-trimmed ivory sofa under chandeliers and soft ivory drapes',
    position: '50% 82%',
    map: 'https://www.google.com/maps/search/?api=1&query=Sangam+Hall+Thanjavur',
  },
]

function useCountdown(target) {
  const calculate = () => {
    const diff = Math.max(0, target.getTime() - Date.now())
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }
  const [remaining, setRemaining] = useState(calculate)
  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(calculate()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  return remaining
}

function Ornament({ className = '' }) {
  return (
    <span className={`ornament ${className}`} aria-hidden="true">
      <i />
      <svg viewBox="0 0 34 22" width="34" height="22" fill="none">
        <path d="M17 1.5c4.5 0 8.2 3.1 8.2 6.9 0 3.8-3.7 6.9-8.2 9.7-4.5-2.8-8.2-5.9-8.2-9.7 0-3.8 3.7-6.9 8.2-6.9Z" stroke="currentColor" strokeWidth=".9" />
        <path d="M17 4.4c2.6 0 4.7 1.8 4.7 4s-2.1 4-4.7 5.7c-2.6-1.7-4.7-3.5-4.7-5.7s2.1-4 4.7-4Z" fill="currentColor" opacity=".55" />
        <circle cx="17" cy="20" r="1.1" fill="currentColor" />
        <path d="M1 11h9M24 11h9" stroke="currentColor" strokeWidth=".8" opacity=".7" />
      </svg>
      <i />
    </span>
  )
}

function Mandala({ className = '' }) {
  return (
    <svg className={`mandala ${className}`} viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth=".7">
        <circle cx="200" cy="200" r="196" opacity=".55" />
        <circle cx="200" cy="200" r="166" opacity=".3" />
        <circle cx="200" cy="200" r="104" opacity=".45" />
        <circle cx="200" cy="200" r="42" opacity=".5" />
        {[...Array(28)].map((_, i) => (
          <g key={i} transform={`rotate(${i * 12.857} 200 200)`} opacity={i % 2 ? '.45' : '.75'}>
            <path d="M200 34c13 22 13 46 0 70-13-24-13-48 0-70Z" />
            <path d="M200 18c5 11 5 22 0 33-5-11-5-22 0-33Z" opacity=".55" />
            <circle cx="200" cy="96" r="2.2" fill="currentColor" stroke="none" />
          </g>
        ))}
        {[...Array(16)].map((_, i) => (
          <g key={`i${i}`} transform={`rotate(${i * 22.5} 200 200)`} opacity=".45">
            <path d="M200 104c9 12 9 28 0 40-9-12-9-28 0-40Z" />
          </g>
        ))}
      </g>
    </svg>
  )
}

function PetalField({ count = 10, className = '' }) {
  const petals = useRef(
    Array.from({ length: count }, (_, i) => ({
      left: `${(i * 37 + 11) % 96}%`,
      delay: `${((i * 2.7) % 13).toFixed(1)}s`,
      duration: `${(11 + (i * 1.9) % 9).toFixed(1)}s`,
      size: `${6 + (i * 3) % 7}px`,
      drift: `${(i % 2 ? 1 : -1) * (16 + (i * 7) % 32)}px`,
      rotate: `${(i * 47) % 360}deg`,
    })),
  )
  return (
    <div className={`petal-field ${className}`} aria-hidden="true">
      {petals.current.map((petal, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: `calc(${petal.size} * 1.35)`,
            '--drift': petal.drift,
            '--rot': petal.rotate,
          }}
        />
      ))}
    </div>
  )
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY
      const height = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(top > 40)
      setProgress(height > 0 ? Math.min(1, top / height) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        <a href="#top" className="brand" aria-label="Arjun and Nila, back to the beginning">
          <span className="brand-seal" aria-hidden="true">
            <span className="seal-letter">A</span>
            <span className="seal-amp">&amp;</span>
            <span className="seal-letter">N</span>
          </span>
          <span className="brand-names">Arjun <em>&</em> Nila</span>
        </a>
        <nav className="primary-nav" aria-label="Primary">
          <a href="#blessing">Blessing</a>
          <a href="#invitation">Invitation</a>
          <a href="#celebrations">Celebrations</a>
          <a href="#gallery">Gallery</a>
          <a href="#rsvp">RSVP</a>
        </nav>
        <span className="header-date">05 · 12 · 2027</span>
      </div>
      <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  )
}

function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero || !window.matchMedia('(pointer:fine)').matches) return
    let frame = 0
    const onMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        hero.style.setProperty('--hx', x.toFixed(3))
        hero.style.setProperty('--hy', y.toFixed(3))
      })
    }
    hero.addEventListener('pointermove', onMove)
    return () => {
      hero.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero-glow" aria-hidden="true" />
      <img className="hero-garland left" src={asset('/images/floral-garland.svg')} alt="" aria-hidden="true" />
      <img className="hero-garland right" src={asset('/images/floral-garland.svg')} alt="" aria-hidden="true" />
      <PetalField count={11} className="hero-petals" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-overline"><span />The wedding of<span /></p>
          <h1 className="hero-names">
            <span className="name">Arjun</span>
            <span className="weds">weds</span>
            <span className="name">Nila</span>
          </h1>
          <p className="hero-date">
            Sunday, 5 December 2027
            <span className="hero-date-dot" aria-hidden="true" />
            Thanjavur, Tamil Nadu
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#blessing">
              Open the invitation
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 4v16M6 14l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <span className="hero-date-note">A sacred beginning<br />in the heart of Thanjavur</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-stage">
            <img className="hero-stage-img" src={asset('/images/03-couple-sunset-toran.webp')} alt="Arjun and Nila beneath a marigold toran at sunset" fetchPriority="high" />
            <div className="hero-stage-shade" aria-hidden="true" />
          </div>
          <span className="hero-side-note left" aria-hidden="true">Since · 2025</span>
          <span className="hero-side-note right" aria-hidden="true">10.7828° N · 79.1318° E</span>
        </div>
      </div>
      <FlyingParrots />
      <a className="scroll-cue" href="#blessing" aria-label="Scroll to the blessing">
        <span>Unfold the invitation</span>
        <i />
      </a>
    </section>
  )
}

function Blessing() {
  return (
    <section className="section blessing-section" id="blessing">
      <div className="section-inner blessing-grid">
        <figure className="photo-card blessing-photo reveal">
          <div className="photo-card-frame">
            <img src={asset('/images/07-ganesha-diyas.webp')} alt="A golden Ganesha seated among palms, white flowers and glowing brass diyas" loading="lazy" />
          </div>
          <figcaption>
            <span>Shri Ganeshaya Namah</span>
            <em>Every beginning, blessed.</em>
          </figcaption>
        </figure>

        <div className="blessing-copy reveal" style={{ '--reveal-delay': '120ms' }}>
          <span className="eyebrow">An auspicious beginning</span>
          <h2 className="display">First, we bow<br />to <em>Lord Ganesha.</em></h2>
          <p className="shloka devanagari">॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः ॥</p>
          <p className="shloka devanagari small">निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥</p>
          <div className="shloka-translation">
            <p>O Lord of the curved trunk, radiant as a million suns, please remove every obstacle from our path.</p>
          </div>
          <Ornament />
          <p className="handwritten">May this new chapter begin with light, laughter and your blessings.</p>
        </div>
      </div>
    </section>
  )
}

function Invitation() {
  return (
    <section className="section invitation-section" id="invitation">
      <Mandala className="invitation-mandala" />
      <div className="section-inner invitation-grid">
        <figure className="photo-card invitation-photo reveal">
          <div className="photo-card-frame">
            <img src={asset('/images/01-gau-mata-wreath.webp')} alt="Two decorated temple cows beneath a flower wreath framed by lush green palms" loading="lazy" />
          </div>
          <figcaption>
            <span>The sacred courtyard</span>
            <em>Gau mata &amp; the flower wreath</em>
          </figcaption>
        </figure>

        <div className="invitation-panel reveal" style={{ '--reveal-delay': '100ms' }}>
          <div className="invitation-panel-inner">
            <span className="eyebrow">Together with our families</span>
            <p className="hosts">Shri Karthik Viswanathan <em>&amp;</em> Smt. Meenakshi Viswanathan</p>
            <Ornament />
            <p className="invitation-blessing">With the blessings of the Almighty,<br />request the pleasure of your company<br />at the wedding of their beloved children</p>
            <div className="couple-invite">
              <div className="person">
                <h3>Arjun</h3>
                <p>— S/O Shri Karthik Viswanathan &amp; Smt. Meenakshi Viswanathan</p>
              </div>
              <span className="couple-amp" aria-hidden="true">&amp;</span>
              <div className="person">
                <h3>Nila</h3>
                <p>— D/O Shri Ravi Shankar &amp; Smt. Janaki Shankar</p>
              </div>
            </div>
            <Ornament />
            <p className="invitation-date">Sunday, the fifth of December<br /><span>two thousand and twenty-seven</span></p>
            <p className="invitation-place">Sri Brihadeeswarar Temple Mandapam · Thanjavur · Tamil Nadu</p>
            <a className="text-link" href="#celebrations">The celebrations <span aria-hidden="true">→</span></a>
          </div>
          <span className="panel-corner tl" aria-hidden="true" />
          <span className="panel-corner tr" aria-hidden="true" />
          <span className="panel-corner bl" aria-hidden="true" />
          <span className="panel-corner br" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section className="section story-section" id="story">
      <div className="section-inner story-grid">
        <div className="story-copy reveal">
          <span className="eyebrow">Our story</span>
          <h2 className="display">A riverbank,<br />a raga,<br /><em>a forever.</em></h2>
          <p className="story-lead">It began over strong filter coffee and a shared notebook, somewhere between the Cauvery and the great temple tower.</p>
          <p>One conversation became long walks along the river, shared plates of puliyodarai, and a friendship that quietly turned into something more. Two years later, beneath the temple bells at dawn, Arjun asked the question that began our forever.</p>
          <p>Now we cannot wait to celebrate with the people we love most — with nadaswaram, marigolds, and a feast worthy of the occasion.</p>
          <blockquote className="story-quote">
            <span>“</span>
            Between the river and the temple,<br />we found our quiet.
          </blockquote>
          <div className="story-signature">Arjun <em>&amp;</em> Nila</div>
        </div>

        <div className="story-visual reveal" style={{ '--reveal-delay': '140ms' }}>
          <figure className="story-main">
            <img src={asset('/images/12-couple-sunset-standing.webp')} alt="Arjun and Nila in the evening light" style={{ objectPosition: '50% 62%' }} />
          </figure>
          <figure className="story-inset">
            <img src={asset('/images/03-couple-sunset-toran.webp')} alt="Arjun and Nila beneath a marigold toran" />
          </figure>
        </div>
      </div>
    </section>
  )
}

function SaveTheDate() {
  const remaining = useCountdown(WEDDING_DATE)
  const units = [
    ['Days', remaining.days],
    ['Hours', remaining.hours],
    ['Minutes', remaining.minutes],
    ['Seconds', remaining.seconds],
  ]
  return (
    <section className="save-strip" aria-label="Save the date and countdown">
      <Mandala className="save-mandala" />
      <div className="save-inner">
        <div className="save-date-block">
          <span className="eyebrow light">Save the date</span>
          <p className="save-date">Sunday<span>·</span>5 December 2027</p>
          <p className="save-venue">Thanjavur, Tamil Nadu · India</p>
        </div>
        <div className="countdown" aria-label="Time until the muhurtham">
          {units.map(([label, value]) => (
            <div className="countdown-unit" key={label}>
              <span className="countdown-value">{String(value).padStart(2, '0')}</span>
              <span className="countdown-label">{label}</span>
            </div>
          ))}
        </div>
        <p className="save-note">until the muhurtham<br /><span>at first light</span></p>
      </div>
    </section>
  )
}

function Events() {
  return (
    <section className="section events-section" id="celebrations">
      <Mandala className="events-mandala" />
      <div className="section-inner">
        <header className="section-heading centered reveal">
          <span className="eyebrow">The auspicious days</span>
          <h2 className="display">Wedding <em>celebrations</em></h2>
          <p className="section-lede">Come for the rituals, stay for the music, and feast with us beneath the lights.</p>
        </header>

        <div className="events-list">
          {events.map((event, index) => (
            <article className={`event-row ${index % 2 ? 'reverse' : ''}`} key={event.name}>
              <div className="event-visual reveal">
                <div className="event-photo">
                  <img src={event.image} alt={event.alt} loading="lazy" style={{ objectPosition: event.position || '50% 50%' }} />
                  <span className="event-photo-index" aria-hidden="true">{event.no}</span>
                </div>
                <span className="event-photo-caption">{event.photoCaption}</span>
              </div>

              <div className="event-card reveal" style={{ '--reveal-delay': '120ms' }}>
                <span className="event-kicker">{event.kicker}</span>
                <h3 className="event-name">{event.name}</h3>
                <div className="event-rule"><span /><i /><span /></div>
                <p className="event-date">{event.date}</p>
                <dl className="event-details">
                  <div><dt>Time</dt><dd>{event.time}</dd></div>
                  <div><dt>Venue</dt><dd>{event.venue}</dd></div>
                  <div><dt>Attire</dt><dd>{event.attire}</dd></div>
                </dl>
                <p className="event-text">{event.text}</p>
                {event.mini && (
                  <figure className="event-mini">
                    <img src={event.mini} alt={event.miniAlt} loading="lazy" />
                    <figcaption>{event.no === '01' ? 'Marigolds, haldi & a little mischief' : 'Henna, jasmine & old Tamil songs'}</figcaption>
                  </figure>
                )}
                <a className="text-link event-link" href={event.map} target="_blank" rel="noreferrer">
                  View location <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Rsvp() {
  const [attending, setAttending] = useState('yes')
  const [guests, setGuests] = useState(2)
  const [form, setForm] = useState({ name: '', note: '' })
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section className="section rsvp-section" id="rsvp">
      <PetalField count={7} className="rsvp-petals" />
      <Mandala className="rsvp-mandala" />
      <div className="section-inner rsvp-grid">
        <div className="rsvp-copy reveal">
          <span className="eyebrow">Kindly reply</span>
          <h2 className="display">Will you join<br /><em>us?</em></h2>
          <p>Nothing would make our day more complete than celebrating it with you. Kindly let us know by <strong>1 November 2027</strong>.</p>
          <div className="rsvp-aside">
            <span className="rsvp-seal" aria-hidden="true">
              <span className="seal-letter">A</span>
              <span className="seal-amp">&amp;</span>
              <span className="seal-letter">N</span>
            </span>
            <p>With love,<br />Arjun &amp; Nila</p>
          </div>
          <div className="rsvp-detail">
            <span>Muhurtham</span>
            <p>6:45 AM · Sunday, 5 December 2027</p>
          </div>
        </div>

        <div className="rsvp-form-wrap reveal" style={{ '--reveal-delay': '120ms' }}>
          {!sent ? (
            <form className="rsvp-form" onSubmit={submit}>
              <div className="field">
                <label htmlFor="rsvp-name">Your name</label>
                <input
                  id="rsvp-name"
                  type="text"
                  placeholder="Full name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  required
                />
              </div>

              <fieldset className="field field-choice">
                <legend>Will you attend?</legend>
                <div className="choice-grid">
                  <button
                    type="button"
                    className={`choice ${attending === 'yes' ? 'selected' : ''}`}
                    onClick={() => setAttending('yes')}
                    aria-pressed={attending === 'yes'}
                  >
                    <span className="choice-icon">✺</span>
                    Joyfully accepts
                  </button>
                  <button
                    type="button"
                    className={`choice ${attending === 'no' ? 'selected' : ''}`}
                    onClick={() => setAttending('no')}
                    aria-pressed={attending === 'no'}
                  >
                    <span className="choice-icon">✧</span>
                    Sends blessings
                  </button>
                </div>
              </fieldset>

              {attending === 'yes' && (
                <div className="field field-guests">
                  <div>
                    <label htmlFor="rsvp-guests">Guests</label>
                    <p className="field-hint">Including yourself</p>
                  </div>
                  <div className="stepper" aria-label="Number of guests">
                    <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} aria-label="Remove a guest">−</button>
                    <span id="rsvp-guests" aria-live="polite">{guests}</span>
                    <button type="button" onClick={() => setGuests(Math.min(6, guests + 1))} aria-label="Add a guest">+</button>
                  </div>
                </div>
              )}

              <div className="field">
                <label htmlFor="rsvp-note">A note for the couple <span>(optional)</span></label>
                <textarea
                  id="rsvp-note"
                  rows="2"
                  placeholder="A song request, a blessing, or simply hello…"
                  value={form.note}
                  onChange={(event) => setForm({ ...form, note: event.target.value })}
                />
              </div>

              <button type="submit" className="button button-primary button-full">
                Send our reply
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <p className="form-footnote">Your reply is a keepsake to us. No emails, ever.</p>
            </form>
          ) : (
            <div className="rsvp-success" role="status">
              <span className="success-mark">✦</span>
              <p className="eyebrow">With gratitude</p>
              <h3>{attending === 'yes' ? `We'll see you there, ${form.name.split(' ')[0] || 'dear one'}.` : 'Your blessings mean the world.'}</h3>
              <p>{attending === 'yes' ? `A place at our table is reserved for ${guests} ${guests === 1 ? 'guest' : 'guests'}. We cannot wait to celebrate with you.` : 'Thank you for your love and blessings — we will carry them with us into this new chapter.'}</p>
              <Ornament />
              <button type="button" className="text-link" onClick={() => setSent(false)}>Edit reply</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <PetalField count={9} className="footer-petals" />
      <Mandala className="footer-mandala" />
      <div className="footer-inner reveal">
        <span className="eyebrow light">A sacred beginning</span>
        <p className="footer-script">with the blessings of our families</p>
        <h2 className="footer-names">Arjun <em>&amp;</em> Nila</h2>
        <div className="footer-ornament"><span /><i>✦</i><span /></div>
        <p className="footer-date">Sunday · 5 December 2027 · Thanjavur, Tamil Nadu</p>
        <p className="footer-thanks">Thank you for being part of our story.</p>
        <div className="footer-parrot"><ParrotPerch /></div>
        <a className="footer-credit" href="https://aaiyeji.in" target="_blank" rel="noreferrer">
          Made with <span aria-label="love">❤️</span> by aaiyeji.in
        </a>
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'))
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Blessing />
        <Invitation />
        <Story />
        <SaveTheDate />
        <Events />
        <Gallery />
        <Rsvp />
      </main>
      <Footer />
    </div>
  )
}
