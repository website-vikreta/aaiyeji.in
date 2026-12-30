export default function LanguageSwitcher({ language, onChange }) {
  return (
    <div className="lang-switch" role="group" aria-label="Language switcher">
      <button
        type="button"
        className={`lang-switch__btn ${language === 'en' ? 'is-active' : ''}`}
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        className={`lang-switch__btn ${language === 'hi' ? 'is-active' : ''}`}
        onClick={() => onChange('hi')}
        aria-pressed={language === 'hi'}
      >
        हिंदी
      </button>
    </div>
  );
}
