import React from 'react';

const LANTERN_SOURCES = {
  1: '/assets/lantern/lantern-01.webp',
  2: '/assets/lantern/lantern-02.webp',
  3: '/assets/lantern/lantern-03.webp',
};

const DEPTH_CLASSES = {
  foreground: 'z-30 blur-[1.6px]',
  midground: 'z-20',
  background: 'z-10 blur-[0.7px]',
};

export default function Lantern({
  left,
  staticTop = 35,
  width,
  depth = 'midground',
  variant = 1,
  duration = 26,
  delay = 0,
  glowDuration = 4.4,
  opacity = 0.92,
  swayA = 16,
  swayB = -18,
  swayC = 10,
  rotStart = -2,
  rotMid = 2.2,
  rotEnd = -1.5,
  scale = 1,
  desktopOnly = false,
  reducedMotion = false,
}) {
  const src = LANTERN_SOURCES[variant] || LANTERN_SOURCES[1];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute ${DEPTH_CLASSES[depth]} ${
        desktopOnly ? 'hidden md:block' : 'block'
      } ${reducedMotion ? '' : 'lantern-float'}`}
      style={{
        left,
        top: reducedMotion ? `${staticTop}%` : '102vh',
        width: `${width}px`,
        opacity: reducedMotion ? opacity * 0.85 : undefined,
        '--duration': `${duration}s`,
        '--delay': `${delay}s`,
        '--glow-duration': `${glowDuration}s`,
        '--lantern-opacity': opacity,
        '--sway-a': `${swayA}px`,
        '--sway-b': `${swayB}px`,
        '--sway-c': `${swayC}px`,
        '--rot-start': `${rotStart}deg`,
        '--rot-mid': `${rotMid}deg`,
        '--rot-end': `${rotEnd}deg`,
        '--lantern-scale': scale,
      }}
    >
      <div className="relative">
        {/* Warm orange & yellow inner luminescence */}
        <span
          className="pointer-events-none absolute inset-x-[12%] bottom-[8%] top-[28%] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 62%, rgba(255, 210, 96, 0.5) 0%, rgba(255, 122, 24, 0.2) 52%, transparent 76%)',
          }}
        />
        <img
          src={src}
          alt=""
          draggable={false}
          className={`relative w-full h-auto block ${reducedMotion ? '' : 'lantern-glow'}`}
        />
      </div>
    </div>
  );
}
