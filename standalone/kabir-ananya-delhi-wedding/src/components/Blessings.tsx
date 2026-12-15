import type { CSSProperties } from 'react'
import { wedding } from '../data/wedding'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Blessings() {
  return (
    <section className="blessings photo-section" aria-labelledby="blessings-title">
      <img
        className="photo-bg blessings-bg"
        src={wedding.images.blessings}
        alt="A floral wreath in a garden setting"
        loading="lazy"
        decoding="async"
      />
      <div className="photo-wash photo-wash--blessings" aria-hidden="true" />

      <div className="blessings-inner">
        <div className="blessings-content">
          <p className="blessings-sanskrit" data-drop>
            {wedding.auspicious}
          </p>
          <span className="gold-rule gold-rule--small" data-drop style={delay(60)} aria-hidden="true">
            <i />
            <b>✦</b>
            <i />
          </span>
          <h2 className="blessings-title" id="blessings-title" data-drop style={delay(100)}>
            {wedding.copy.blessingsTitle}
          </h2>
          <p className="blessings-copy" data-drop style={delay(160)}>
            {wedding.copy.blessingsBody}
          </p>

          <div className="blessing-parents" data-drop style={delay(220)}>
            <div>
              <span>Groom&apos;s parents</span>
              <strong>{wedding.parents.groom}</strong>
            </div>
            <div className="blessing-divider" aria-hidden="true">
              <i />
              <b>✦</b>
              <i />
            </div>
            <div>
              <span>Bride&apos;s parents</span>
              <strong>{wedding.parents.bride}</strong>
            </div>
          </div>

          <p className="blessings-signoff" data-drop style={delay(280)}>
            {wedding.hosts}
          </p>
        </div>
      </div>

      <p className="photo-side-label" aria-hidden="true">
        With love, from our families
      </p>
    </section>
  )
}
