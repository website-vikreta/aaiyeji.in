import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { RoyalCrest } from '../components/RoyalCrest';

interface Experience07FinaleProps {
  onJumpTo: (id: string) => void;
}

export function Experience07Finale({ onJumpTo }: Experience07FinaleProps) {
  return (
    <footer
      id="finale"
      style={{
        position: 'relative',
        padding: 'clamp(6rem, 12vw, 10rem) 0 3.5rem',
        background:
          'linear-gradient(180deg, #070B0E 0%, #071319 100%)',
        borderTop: '1px solid rgba(212,175,55,0.18)',
        overflow: 'hidden',
      }}
    >
      <div className="royal-container" style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: 740, margin: '0 auto' }}
        >
          <p
            className="font-sans"
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.28em',
              color: '#C8A96A',
              textTransform: 'uppercase',
              marginBottom: '1.75rem',
            }}
          >
            VI · Until Udaipur
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <RoyalCrest initials={weddingConfig.couple.monogramInitials} size={136} />
          </div>

          <h2
            className="font-editorial"
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.9rem)',
              fontWeight: 400,
              lineHeight: 1.12,
              color: '#F5EFE6',
              marginBottom: '1.15rem',
            }}
          >
            Until the Palace Doors Open for You
          </h2>

          <p
            className="font-editorial"
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
              fontStyle: 'italic',
              color: '#DFD5C5',
              lineHeight: 1.7,
              marginBottom: '2.5rem',
            }}
          >
            Your presence is the greatest heirloom our families could ask for. We await you
            beneath the lanterns of {weddingConfig.destination.palaceName}.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', marginBottom: '4.5rem' }}>
            <button
              type="button"
              onClick={() => onJumpTo('guest')}
              className="btn-gold"
            >
              Confirm Your Attendance
            </button>
            <button
              type="button"
              onClick={() => onJumpTo('awakens')}
              className="btn-royal"
            >
              <ArrowUp size={15} color="#D4AF37" />
              <span>Return to Palace Entrance</span>
            </button>
          </div>
        </motion.div>

        {/* Premium Footer */}
        <div
          style={{
            borderTop: '1px solid rgba(212,175,55,0.18)',
            paddingTop: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <span
            className="font-display"
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.24em',
              color: '#9F9383',
              textTransform: 'uppercase',
            }}
          >
            {weddingConfig.couple.bride.firstName} &amp; {weddingConfig.couple.groom.firstName} ·{' '}
            {weddingConfig.seasonDatesLabel}
          </span>

          <a
            href={weddingConfig.brand.footerCreditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans"
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.12em',
              color: '#D4AF37',
              textDecoration: 'none',
            }}
          >
            {weddingConfig.brand.footerCredit}
          </a>
        </div>
      </div>
    </footer>
  );
}
