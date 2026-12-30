import { ArrowUp } from 'lucide-react';
import ArchDivider from './motion/ArchDivider';

export default function Footer({ t }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <ArchDivider variant="light" />
        <p className="footer__closing">{t.footer.closing}</p>
        <p className="footer__names">{t.footer.names}</p>
        <p className="footer__meta">
          {t.footer.date} &middot; {t.footer.location}
        </p>

        <button type="button" className="footer__top-btn" onClick={scrollToTop}>
          <ArrowUp size={15} aria-hidden="true" />
          {t.footer.backToTop}
        </button>
      </div>
    </footer>
  );
}
