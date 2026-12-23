import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { TRANSLATIONS } from './data/translations';
import Home from './pages/Home';

/**
 * Resolves invitation language from URL pathname:
 *  - Default base route (`/` or `/to-sakshi-nikhil-wedding`) -> Hindi (`hi`)
 *  - `/en` (or `/to-sakshi-nikhil-wedding/en`)               -> English (`en`)
 * Separate routes are used rather than an in-page language toggle.
 */
function resolveLanguageFromPath(fallback = 'hi') {
  if (typeof window === 'undefined') return fallback;
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/en' || path.endsWith('/en')) return 'en';
  return fallback;
}

export default function App({ language }) {
  const activeLanguage = language || resolveLanguageFromPath('hi');
  const t = TRANSLATIONS[activeLanguage] || TRANSLATIONS.hi;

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
