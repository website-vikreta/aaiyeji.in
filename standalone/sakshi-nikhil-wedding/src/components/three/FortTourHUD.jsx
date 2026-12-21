import { useEffect, useState } from 'react';
import { Compass } from 'lucide-react';

const STOPS = [
  { id: 'home', en: 'Fort Gate', hi: 'किला द्वार' },
  { id: 'welcome', en: 'Courtyard', hi: 'दरबार आंगन' },
  { id: 'couple', en: 'Portrait Hall', hi: 'चित्र कक्ष' },
  { id: 'celebrations', en: 'Mandap', hi: 'मंडप समारोह' },
  { id: 'gallery', en: 'Chhatri Gallery', hi: 'छतरी गैलरी' },
  { id: 'venue', en: 'Aerial View', hi: 'विहंगम दृश्य' },
  { id: 'rsvp', en: 'RSVP', hi: 'RSVP' },
];

export default function FortTourHUD({ language }) {
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    STOPS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const currentStop = STOPS.find((s) => s.id === active) || STOPS[0];

  return (
    <aside className="fort-hud" aria-label="3D Fort Tour Navigation">
      <div className="fort-hud__current">
        <Compass size={14} aria-hidden="true" />
        <span>{language === 'hi' ? currentStop.hi : currentStop.en}</span>
      </div>

      <div className="fort-hud__track">
        <div className="fort-hud__fill" style={{ height: `${progress}%` }} />
        {STOPS.map((stop) => (
          <a
            key={stop.id}
            href={`#${stop.id}`}
            className={`fort-hud__dot ${active === stop.id ? 'is-active' : ''}`}
            title={language === 'hi' ? stop.hi : stop.en}
            aria-label={language === 'hi' ? stop.hi : stop.en}
          />
        ))}
      </div>
    </aside>
  );
}
