import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { TRANSLATIONS } from './data/translations';
import Home from './pages/Home';

/**
 * Resolves language from URL path so the footer can provide two separate links
 * (/to-sakshi-nikhil-wedding for English, /to-sakshi-nikhil-wedding/hi for Hindi).
 */
function resolveLanguageFromPath(fallback = 'en') {
  if (typeof window === 'undefined') return fallback;
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path.endsWith('/hi')) return 'hi';
  return fallback;
}

export default function App({ language }) {
  const activeLanguage = language || resolveLanguageFromPath('en');
  const t = TRANSLATIONS[activeLanguage] || TRANSLATIONS.en;

  useEffect(() => {
    document.documentElement.lang = activeLanguage;
    document.title = t.metaTitle;
  }, [activeLanguage, t.metaTitle]);

  return (
    <MotionConfig reducedMotion="user">
      <Home t={t} language={activeLanguage} />
    </MotionConfig>
  );
}
