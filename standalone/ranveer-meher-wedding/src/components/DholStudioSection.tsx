import React from 'react';
import { dholAudio } from '../audio/dholAudio';

interface DholStudioSectionProps {
  isGroovePlaying: boolean;
  activeBeatSide: 'dagga' | 'tilli' | 'both' | null;
  onToggleGroove: () => void;
}

export const DholStudioSection: React.FC<DholStudioSectionProps> = ({
  isGroovePlaying,
  activeBeatSide,
  onToggleGroove,
}) => {
  return (
    <section id="dhol-studio" className="dhol-interlude">
      <div className="ed-container">
        <div className="dhol-interlude-grid">
          {/* Atmospheric Punjabi Dhol Courtyard Photography */}
          <div className="reveal-frame parallax-img-wrap" style={{ aspectRatio: '3 / 2' }}>
            <img
              src="/to-ranveer-meher-wedding/photos/dhol-celebration.webp"
              alt="Traditional ornate Punjabi wooden Dhol drums with burgundy and gold tassels amidst brass diyas and rose petals at dusk"
              className="cinema-img parallax-img"
              loading="lazy"
            />
          </div>

          {/* Refined Musical Interlude Editorial */}
          <div className="ed-reveal">
            <p className="eyebrow-light" style={{ margin: '0 0 0.9rem', color: '#E8D9BE' }}>
              <span className="font-gurmukhi" style={{ letterSpacing: '0.06em', marginRight: '0.6rem' }}>
                ਢੋਲ ਦੀ ਥਾਪ
              </span>
              · Musical Interlude
            </p>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)',
                fontWeight: 400,
                lineHeight: 1.08,
                margin: '0 0 1.4rem',
                color: '#F5F0E7',
              }}
            >
              The Rhythm of Patiala
            </h2>

            <p
              className="font-editorial"
              style={{
                fontSize: '1.26rem',
                lineHeight: 1.72,
                color: 'rgba(245, 240, 231, 0.86)',
                margin: '0 0 2.25rem',
                maxWidth: '490px',
              }}
            >
              In Punjab, joy is announced by the deep resonance of the goat-skin <em>Dagga</em> and
              the crisp cadence of the bamboo <em>Tilli</em>. Listen to our live synthesized Punjabi
              Dhol rhythm while exploring the celebrations ahead.
            </p>

            {/* Accessible Play/Pause Control & Subtle Percussion Taps */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem' }}>
              <button
                type="button"
                onClick={onToggleGroove}
                aria-pressed={isGroovePlaying}
                className={`pulse-ring-minimal ${activeBeatSide ? 'is-beating' : ''}`}
                aria-label={isGroovePlaying ? 'Pause Punjabi Dhol audio' : 'Play Punjabi Dhol audio'}
              >
                <span style={{ fontSize: '1.1rem', letterSpacing: '0.05em' }}>
                  {isGroovePlaying ? '❚❚' : '▶'}
                </span>
              </button>

              <div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#E8D9BE',
                    fontWeight: 600,
                  }}
                >
                  {isGroovePlaying ? 'Bhangra Chaal · Playing' : 'Play Punjabi Dhol'}
                </div>
                <div
                  className="font-editorial"
                  style={{ fontSize: '1.02rem', fontStyle: 'italic', color: '#B88A86', marginTop: '0.2rem' }}
                >
                  {isGroovePlaying ? 'Tap again to pause accompaniment' : 'Audio starts only when you press play'}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.85rem',
                marginTop: '2.2rem',
                paddingTop: '1.75rem',
                borderTop: '1px solid rgba(232, 217, 190, 0.2)',
              }}
            >
              <button
                type="button"
                className="btn-editorial-outline"
                style={{ color: '#E8D9BE', borderColor: 'rgba(232, 217, 190, 0.4)' }}
                onClick={() => dholAudio.playDagga(1)}
              >
                Strike Dagga (Bass)
              </button>
              <button
                type="button"
                className="btn-editorial-outline"
                style={{ color: '#E8D9BE', borderColor: 'rgba(232, 217, 190, 0.4)' }}
                onClick={() => dholAudio.playTilli(1)}
              >
                Strike Tilli (Treble)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
