const EMBERS = [
  { left: '8%', top: '78%', size: 4, duration: '7s', delay: '0s' },
  { left: '14%', top: '42%', size: 3, duration: '9s', delay: '1.2s' },
  { left: '22%', top: '86%', size: 5, duration: '8s', delay: '2.5s' },
  { left: '30%', top: '30%', size: 3, duration: '10s', delay: '0.6s' },
  { left: '70%', top: '82%', size: 4, duration: '8.5s', delay: '1.8s' },
  { left: '78%', top: '45%', size: 3, duration: '7.5s', delay: '3.1s' },
  { left: '85%', top: '74%', size: 5, duration: '9.5s', delay: '0.4s' },
  { left: '92%', top: '55%', size: 3, duration: '8s', delay: '2.2s' },
  { left: '18%', top: '62%', size: 4, duration: '11s', delay: '3.8s' },
  { left: '82%', top: '28%', size: 4, duration: '10.5s', delay: '1.5s' },
];

export default function GoldenParticles() {
  return (
    <div aria-hidden="true">
      {EMBERS.map((ember, idx) => (
        <span
          key={idx}
          className="gold-ember"
          style={{
            left: ember.left,
            top: ember.top,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            animationDuration: ember.duration,
            animationDelay: ember.delay,
          }}
        />
      ))}
    </div>
  );
}
