import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { InvitationContent, Language, WEDDING_CONFIG } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './VenueSection.module.css';

interface VenueSectionProps {
  lang: Language;
  content: InvitationContent['venue'];
}

/**
 * Section 6 — Royal Venue Destination Card (Star Resort, Bhusawal).
 * Frames the Dwarka sunset palace artwork as a tasteful destination banner
 * representing the royal wedding & reception setting without replacing
 * the invitation's ivory & royal-blue stationery backdrop.
 */
export const VenueSection: React.FC<VenueSectionProps> = ({ lang, content }) => {
  return (
    <section
      id="wedding-venue"
      className={styles.section}
      aria-label={content.resortName}
    >
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.destinationContent}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Framed Dwarka Scenic Header Representing the Royal Wedding/Reception Destination */}
          <div className={styles.scenicBanner}>
            <img
              src={MASTER_ASSETS.dwarkaVenueBackdrop}
              alt={
                lang === 'en'
                  ? 'Royal Dwarka palace by the sunset waters representing the wedding and reception destination'
                  : 'विवाह व स्वागत समारंभाच्या शाही स्थळाची दिव्य द्वारका झलक'
              }
              className={styles.scenicImg}
              loading="lazy"
            />
            <div className={styles.scenicFade} aria-hidden="true" />
          </div>

          <div className={styles.cardBody}>
            <div className={styles.pinBeaconWrap} aria-hidden="true">
              <span className={styles.beaconRing} />
              <span className={styles.beaconCore}>
                <MapPin size={22} strokeWidth={1.9} />
              </span>
            </div>

            <p className="editorial-eyebrow">{content.eyebrow}</p>
            <h2 className={styles.resortName}>{content.resortName}</h2>
            <p className={styles.address}>{content.address}</p>
            <p className={styles.sameVenueNote}>{content.sameVenueNote}</p>

            <a
              href={WEDDING_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-celestial ${styles.directionsBtn}`}
              aria-label={
                lang === 'en'
                  ? 'Open Star Resort, Bhusawal in Google Maps'
                  : 'स्टार रिसॉर्ट, भुसावळ — Google Maps वर पहा'
              }
            >
              <MapPin size={18} strokeWidth={2} aria-hidden="true" />
              <span>{content.ctaButton}</span>
              <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
