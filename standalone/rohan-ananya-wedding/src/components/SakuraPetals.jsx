import { useMemo } from 'react';

export default function SakuraPetals({ count = 8 }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 12.5 + 4) % 100}%`,
      size: 10 + (i % 3) * 3,
      duration: 14 + (i % 4) * 3,
      delay: -(i * 2.1),
      opacity: 0.4 + (i % 3) * 0.15,
    }));
  }, [count]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute -top-8 will-change-transform"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.25}px`,
            opacity: petal.opacity,
            animation: `sakuraFall ${petal.duration}s linear ${petal.delay}s infinite`,
          }}
        >
          <svg viewBox="0 0 24 30" className="h-full w-full fill-[#eabec8]/85">
            <path d="M12 1C7 6 3 12 4 19c1 5 5 9 8 10 3-1 7-5 8-10 1-7-3-13-8-18z" />
          </svg>
        </div>
      ))}
    </div>
  );
}
