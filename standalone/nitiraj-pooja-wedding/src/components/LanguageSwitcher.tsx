import React from 'react';
import { Language } from '../data/content';
import styles from './LanguageSwitcher.module.css';

interface LanguageSwitcherProps {
  lang: Language;
  onSelectLanguage: (next: Language) => void;
  variant?: 'hero' | 'inline';
}

/**
 * Small, elegant inline language switch placed inside the opening section only.
 * Not a navigation bar or header menu.
 */
export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  lang,
  onSelectLanguage,
  variant = 'hero',
}) => {
  return (
    <div
      className={`${styles.switcher} ${variant === 'inline' ? styles.inline : styles.hero}`}
      role="group"
      aria-label="Language selection / भाषा निवड"
    >
      <button
        type="button"
        onClick={() => onSelectLanguage('mr')}
        className={`${styles.option} ${styles.mr} ${lang === 'mr' ? styles.active : ''}`}
        aria-pressed={lang === 'mr'}
      >
        मराठी
      </button>
      <span className={styles.sep} aria-hidden="true">
        •
      </span>
      <button
        type="button"
        onClick={() => onSelectLanguage('en')}
        className={`${styles.option} ${styles.en} ${lang === 'en' ? styles.active : ''}`}
        aria-pressed={lang === 'en'}
      >
        English
      </button>
    </div>
  );
};
