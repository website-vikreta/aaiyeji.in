import React from 'react';

const PETALS = [
  { left: '8%', delay: '0s', duration: '14s', size: 18, rotate: 15 },
  { left: '21%', delay: '3.2s', duration: '17s', size: 14, rotate: 65 },
  { left: '36%', delay: '1.5s', duration: '15.5s', size: 20, rotate: 110 },
  { left: '54%', delay: '4.6s', duration: '18s', size: 15, rotate: 40 },
  { left: '72%', delay: '2.1s', duration: '16s', size: 18, rotate: 145 },
  { left: '88%', delay: '5.5s', duration: '14.5s', size: 16, rotate: 25 },
];

export default function FloatingPetals({ reducedMotion = false }) {
  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
    >
      {PETALS.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 32 32"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            animation: `petalDrift ${petal.duration} linear ${petal.delay} infinite`,
          }}
          className="absolute -top-8 opacity-0 drop-shadow-sm"
        >
          <path
            d="M16 3C11 9 7 15 9 22C11 27 16 29 16 29C16 29 21 27 23 22C25 15 21 9 16 3Z"
            fill={idx % 2 === 0 ? '#D88D96' : '#E7B1B7'}
            fillOpacity="0.72"
            stroke="#A47A4C"
            strokeOpacity="0.35"
            strokeWidth="0.75"
            transform={`rotate(${petal.rotate} 16 16)`}
          />
        </svg>
      ))}
    </div>
  );
}
