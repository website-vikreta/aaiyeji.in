import { wedding } from '../data/wedding'
import { BotanicalRing, Divider, Sprig } from './Ornaments'
import PetalField from './PetalField'

export default function Blessing() {
  return (
    <section className="blessing" aria-label="A garden blessing">
      <BotanicalRing className="blessing-ring" />
      <PetalField count={9} className="blessing-petals" />
      <Sprig className="blessing-sprig left" />
      <Sprig className="blessing-sprig right" />
      <div className="section-inner blessing-inner reveal">
        <span className="eyebrow light">A garden blessing</span>
        <blockquote>
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          {wedding.quote.text}
        </blockquote>
        <p className="blessing-author">
          {wedding.quote.author} <span>{wedding.quote.source}</span>
        </p>
        <Divider className="divider-light" />
        <p className="blessing-note">
          May your love be like an English garden: patient in winter, generous in summer, and always, always
          growing.
        </p>
        <span className="blessing-signature">With love, V &amp; A</span>
      </div>
    </section>
  )
}
