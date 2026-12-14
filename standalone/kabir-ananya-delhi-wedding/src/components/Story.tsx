import type { CSSProperties } from 'react'
import { wedding } from '../data/wedding'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Story() {
  return (
    <section className="story photo-section" id="story" aria-labelledby="story-title">
      <img
        className="photo-bg story-bg"
        src={wedding.images.story}
        alt="Kabir and Ananya seated under a floral arch"
        loading="lazy"
      />
      <div className="photo-wash photo-wash--story" aria-hidden="true" />

      <div className="story-inner">
        <article className="paper-note story-note">
          <p className="eyebrow" data-drop>
            Our story
          </p>
          <h2 className="section-title" id="story-title" data-drop style={delay(60)}>
            A Delhi love story
          </h2>
          <span className="gold-rule" data-drop style={delay(120)} aria-hidden="true">
            <i />
            <b>✦</b>
            <i />
          </span>
          <p className="story-copy" data-drop style={delay(170)}>
            {wedding.copy.storyBody}
          </p>

          <div className="couple-roles" data-drop style={delay(240)}>
            <div className="role">
              <span>The groom</span>
              <strong>{wedding.couple.groom}</strong>
              <em>Son of Rajeev &amp; Alka Mehra</em>
            </div>
            <span className="role-amp" aria-hidden="true">
              &amp;
            </span>
            <div className="role">
              <span>The bride</span>
              <strong>{wedding.couple.bride}</strong>
              <em>Daughter of Sanjay &amp; Nandini Sharma</em>
            </div>
          </div>

          <p className="story-signature" data-drop style={delay(300)}>
            Kabir <span>&amp;</span> Ananya
          </p>
        </article>
      </div>

      <p className="photo-side-label" aria-hidden="true">
        Two families · One forever
      </p>
    </section>
  )
}
