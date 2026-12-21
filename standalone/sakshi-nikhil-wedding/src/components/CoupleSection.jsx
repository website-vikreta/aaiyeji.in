import { Image as ImageIcon } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import ArchDivider from './motion/ArchDivider';
import HeritageReveal from './motion/HeritageReveal';
import TiltFrame from './motion/TiltFrame';

export default function CoupleSection({ t }) {
  const photo = WEDDING_DATA.coupleHeroPhoto;

  return (
    <section className="section couple" id="couple">
      <div
        className="couple__texture"
        style={{ backgroundImage: `url(${WEDDING_DATA.jaaliImage})` }}
        aria-hidden="true"
      />
      <div className="couple__texture-fade" aria-hidden="true" />

      <div className="container couple__container">
        <HeritageReveal className="section-header">
          <span className="section-eyebrow">{t.couple.eyebrow}</span>
          <h2 className="section-title">{t.couple.heading}</h2>
          <p className="section-subtitle">{t.couple.subtitle}</p>
          <ArchDivider variant="gold" />
        </HeritageReveal>

        <div className="couple__layout">
          <HeritageReveal delay={0.1} className="couple__person couple__person--left">
            <p className="couple__role">{t.couple.brideLabel}</p>
            <h3 className="couple__name">{t.couple.brideName}</h3>
            <div className="couple__flourish" aria-hidden="true" />
          </HeritageReveal>

          <HeritageReveal delay={0.05} className="couple__portrait-wrap">
            <TiltFrame maxTilt={4}>
              <div className="couple__arch-frame">
                <div className="couple__arch-halo" aria-hidden="true" />
                <div className="couple__arch-inner">
                  {photo ? (
                    <img
                      src={photo}
                      alt={`${t.couple.brideName} & ${t.couple.groomName}`}
                      className="couple__photo"
                      loading="lazy"
                    />
                  ) : (
                    <div className="couple__placeholder">
                      <img
                        src={WEDDING_DATA.doorwayImage}
                        alt="Carved sandstone arch at Man Mandir Palace, Gwalior"
                        className="couple__placeholder-bg"
                        loading="lazy"
                      />
                      <div className="couple__placeholder-scrim" aria-hidden="true" />
                      <div className="couple__placeholder-content">
                        <div className="couple__placeholder-icon" aria-hidden="true">
                          <ImageIcon size={22} />
                        </div>
                        <p className="couple__placeholder-title">{t.couple.photoPlaceholderTitle}</p>
                        <p className="couple__placeholder-note">{t.couple.photoPlaceholderNote}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </TiltFrame>
          </HeritageReveal>

          <HeritageReveal delay={0.18} className="couple__person couple__person--right">
            <p className="couple__role">{t.couple.groomLabel}</p>
            <h3 className="couple__name">{t.couple.groomName}</h3>
            <div className="couple__flourish" aria-hidden="true" />
          </HeritageReveal>
        </div>
      </div>
    </section>
  );
}
