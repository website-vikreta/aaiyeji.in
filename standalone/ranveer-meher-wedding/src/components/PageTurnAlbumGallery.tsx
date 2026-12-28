import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GalleryPhoto, WEDDING_CONFIG } from '../data/wedding';
import '../styles/pageTurnBook.css';

gsap.registerPlugin(ScrollTrigger);

interface PageTurnAlbumGalleryProps {
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

export const PageTurnAlbumGallery: React.FC<PageTurnAlbumGalleryProps> = ({ onSelectPhoto }) => {
  const [isPaused, setIsPaused] = useState(false);
  const timelineWrapRef = useRef<HTMLDivElement | null>(null);
  const spineFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrap = timelineWrapRef.current;
    const spine = spineFillRef.current;
    if (!wrap || !spine) return;

    if (prefersReducedMotion) {
      spine.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.6,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" className="editorial-gallery">
      <div className="ed-container">
        {/* Section Editorial Header */}
        <div
          className="ed-reveal"
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
            marginBottom: '0.5rem',
            paddingBottom: '1.25rem',
            borderBottom: '1px solid rgba(173, 137, 81, 0.28)',
          }}
        >
          <div>
            <p className="eyebrow" style={{ margin: '0 0 0.7rem' }}>
              The Patiala Keepsake Album
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)',
                fontWeight: 400,
                lineHeight: 1.06,
                margin: 0,
                color: '#451B27',
              }}
            >
              Through the Palace
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <span
              className="font-editorial"
              style={{ fontSize: '1.1rem', fontStyle: 'italic', color: '#5C3A43' }}
            >
              Turning pages of our celebration
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="btn-editorial-outline"
              style={{
                color: '#451B27',
                borderColor: 'rgba(69, 27, 39, 0.38)',
                padding: '0.62rem 1.25rem',
              }}
            >
              {isPaused ? 'Resume Pages' : 'Pause Turning'}
            </button>
          </div>
        </div>

        {/* Hidden Image Preloader */}
        <div className="imgLoader" aria-hidden="true" />

        {/* 3D CSS Curved Page-Turning Wedding Album */}
        <div className="album-stage">
          <div className="wedding-book-container">
            <div
              className={`wedding-book ${isPaused ? 'is-paused' : ''}`}
              role="img"
              aria-label="Animated 3D turning pages of Ranveer and Meher's wedding photography album"
            >
              <div className="gap" />
              <div className="pages">
                <div className="page" />
                <div className="page" />
                <div className="page" />
                <div className="page" />
                <div className="page" />
                <div className="page" />
              </div>
              <div className="flips">
                <div className="flip flip1">
                  <div className="flip flip2">
                    <div className="flip flip3">
                      <div className="flip flip4">
                        <div className="flip flip5">
                          <div className="flip flip6">
                            <div className="flip flip7" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== ROMANTIC STORY TIMELINE (BELOW PAGES) ==================== */}
        <div id="our-story" className="story-timeline-wrap">
          <div
            className="ed-reveal"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.25rem',
            }}
          >
            <div>
              <p className="eyebrow" style={{ margin: '0 0 0.65rem', color: '#451B27' }}>
                <span className="font-gurmukhi" style={{ letterSpacing: '0.04em', marginRight: '0.5rem' }}>
                  ਪਿਆਰ ਦੀ ਕਹਾਣੀ
                </span>
                · 2022 – 2027
              </p>
              <h3
                className="font-display"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                  fontWeight: 400,
                  lineHeight: 1.08,
                  margin: 0,
                  color: '#451B27',
                }}
              >
                Our Story Through Time
              </h3>
            </div>
            <p
              className="font-editorial"
              style={{
                margin: 0,
                fontSize: '1.14rem',
                fontStyle: 'italic',
                color: '#5C3A43',
              }}
            >
              Five seasons that brought Ranveer &amp; Meher to Patiala
            </p>
          </div>

          <div ref={timelineWrapRef} className="story-timeline-list">
            {/* Scroll-drawn Antique Gold & Burgundy Spine */}
            <div className="story-spine-track" aria-hidden="true">
              <div ref={spineFillRef} className="story-spine-fill" />
            </div>

            {WEDDING_CONFIG.storyTimeline.map((item, idx) => {
              const isAlt = idx % 2 === 1;
              return (
                <article
                  key={item.year}
                  className={`story-milestone ${isAlt ? 'is-alt' : ''}`}
                >
                  <div className="story-node-marker" aria-hidden="true" />

                  {/* Milestone Photograph */}
                  <div
                    className="story-milestone-media story-milestone-photo reveal-frame"
                    onClick={() =>
                      onSelectPhoto({
                        src: item.photo,
                        title: item.title,
                        chapter: `${item.year} · ${item.location}`,
                        orientation: 'landscape',
                      })
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        onSelectPhoto({
                          src: item.photo,
                          title: item.title,
                          chapter: `${item.year} · ${item.location}`,
                          orientation: 'landscape',
                        });
                      }
                    }}
                  >
                    <img src={item.photo} alt={item.title} className="cinema-img" loading="lazy" />
                  </div>

                  {/* Milestone Editorial Narrative */}
                  <div className="story-milestone-text ed-reveal">
                    <div
                      style={{
                        fontSize: '0.72rem',
                        letterSpacing: '0.22em',
                        textTransform: 'uppercase',
                        color: '#AD8951',
                        fontWeight: 600,
                        marginBottom: '0.55rem',
                      }}
                    >
                      {item.season} · {item.location}
                    </div>

                    <div
                      className="font-display"
                      style={{
                        fontSize: 'clamp(1.65rem, 2.8vw, 2.3rem)',
                        fontWeight: 400,
                        lineHeight: 1.15,
                        color: '#451B27',
                        marginBottom: '0.85rem',
                      }}
                    >
                      {item.title}
                    </div>

                    <p
                      className="font-editorial"
                      style={{
                        margin: 0,
                        fontSize: '1.18rem',
                        lineHeight: 1.72,
                        color: '#2C1119',
                      }}
                    >
                      {item.narrative}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
