import { wedding } from '../data/wedding'
import { Divider, Sprig } from './Ornaments'

export default function Invitation() {
  return (
    <section className="section invitation" id="invitation">
      <div className="section-inner invitation-grid">
        <figure className="photo-card invitation-photo reveal">
          <div className="photo-frame">
            <img
              src="/to-vivaan-aanya-wedding/images/06-reception-floral-arch.webp"
              alt="A romantic floral arch in cream and blush roses at Euridge Manor"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            <span>The garden</span>
            <em>Where the roses will be in bloom</em>
          </figcaption>
          <span className="photo-corner tl" aria-hidden="true" />
          <span className="photo-corner br" aria-hidden="true" />
        </figure>

        <div className="invitation-panel reveal" style={{ '--d': '120ms' }}>
          <span className="eyebrow">The invitation</span>
          <p className="invite-hosts">{wedding.families.hosts}</p>
          <Divider />
          <p className="invite-line">{wedding.families.invitation}</p>
          <h2 className="invite-names">
            {wedding.couple.groom} <em>&amp;</em> {wedding.couple.bride}
          </h2>
          <div className="invite-parents">
            <p>
              <span>Son of</span>
              {wedding.families.groomParents}
            </p>
            <p>
              <span>Daughter of</span>
              {wedding.families.brideParents}
            </p>
          </div>
          <Divider />
          <p className="invite-date">
            {wedding.date.weekday}, the nineteenth of June
            <span>two thousand and twenty-seven</span>
          </p>
          <p className="invite-venue">
            at four thirty in the afternoon
            <strong>{wedding.venue.name}</strong>
            {wedding.venue.region}
          </p>
          <a className="text-link" href="#celebrations">
            The celebrations <span aria-hidden="true">→</span>
          </a>
          <Sprig className="panel-sprig tl" />
          <Sprig className="panel-sprig br" />
        </div>
      </div>
    </section>
  )
}
