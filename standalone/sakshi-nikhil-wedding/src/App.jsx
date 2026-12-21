import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { TRANSLATIONS } from './data/translations';
import Home from './pages/Home';

export default function App() {
  const [language, setLanguage] = useState('en');
  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.metaTitle;
  }, [language, t.metaTitle]);

  return (
    <MotionConfig reducedMotion="user">
      <Home t={t} language={language} onLanguageChange={setLanguage} />
    </MotionConfig>
  );
}
