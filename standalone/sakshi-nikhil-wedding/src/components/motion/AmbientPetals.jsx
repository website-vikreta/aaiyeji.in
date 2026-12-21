const PETALS = [
  { left: '7%', delay: '0s', duration: '15s', size: 10, type: 'petal' },
  { left: '19%', delay: '3.2s', duration: '18s', size: 7, type: 'mote' },
  { left: '31%', delay: '6.5s', duration: '16s', size: 11, type: 'petal' },
  { left: '47%', delay: '1.8s', duration: '19s', size: 6, type: 'mote' },
  { left: '62%', delay: '4.7s', duration: '17s', size: 9, type: 'petal' },
  { left: '76%', delay: '8.2s', duration: '14s', size: 8, type: 'mote' },
  { left: '89%', delay: '2.4s', duration: '20s', size: 11, type: 'petal' },
];

export default function AmbientPetals({ variant = 'marigold' }) {
  return (
    <div className={`ambient-layer ambient-layer--${variant}`} aria-hidden="true">
      {PETALS.map((item, idx) => (
        <span
          key={idx}
          className={`ambient-particle ambient-particle--${item.type}`}
          style={{
            left: item.left,
            width: `${item.size}px`,
            height: item.type === 'petal' ? `${Math.round(item.size * 1.45)}px` : `${item.size}px`,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        />
      ))}
    </div>
  );
}
