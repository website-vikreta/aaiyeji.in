import React from 'react';

const PETALS = [
  { left: '12%', delay: '0s', duration: '13s', size: 14 },
  { left: '28%', delay: '3.2s', duration: '16s', size: 11 },
  { left: '48%', delay: '1.4s', duration: '14.5s', size: 15 },
  { left: '68%', delay: '4.1s', duration: '15.5s', size: 12 },
  { left: '84%', delay: '2.3s', duration: '13.5s', size: 14 },
];

export default function PetalOverlay({ reducedMotion = false }) {
  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-20">
      {PETALS.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            animation: `petalFall ${petal.duration} linear ${petal.delay} infinite`,
          }}
          className="absolute -top-6 opacity-0"
        >
          <path
            d="M12 2C8 7 5 12 7 18C9 21 12 22 12 22C12 22 15 21 17 18C19 12 16 7 12 2Z"
            fill={idx % 2 === 0 ? '#9E2A2B' : '#B84A4D'}
            fillOpacity="0.68"
          />
        </svg>
      ))}
    </div>
  );
}
