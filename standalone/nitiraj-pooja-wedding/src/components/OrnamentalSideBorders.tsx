import React from 'react';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './OrnamentalSideBorders.module.css';

const RAIL_MOTIFS: Array<{ kind: 'feather' | 'flute'; id: string }> = [
  { kind: 'feather', id: 'f1' },
  { kind: 'flute', id: 'b1' },
  { kind: 'feather', id: 'f2' },
  { kind: 'flute', id: 'b2' },
  { kind: 'feather', id: 'f3' },
  { kind: 'flute', id: 'b3' },
];

/**
 * Slender vertical peacock-feather & Krishna-flute ornamental borders
 * featuring 6 alternating motifs on both left and right edges.
 * Scales smoothly from desktop (52px) down to a delicate mobile rail (22px)
 * so desktop and mobile share the exact same stationery framing.
 */
export const OrnamentalSideBorders: React.FC = () => {
  const renderRail = (side: 'left' | 'right') => {
    const isRight = side === 'right';
    return (
      <aside
        className={`${styles.rail} ${isRight ? styles.rightRail : styles.leftRail}`}
        aria-hidden="true"
      >
        <span className={styles.hairline} />
        {RAIL_MOTIFS.map((item, idx) => (
          <React.Fragment key={`${side}-${item.id}`}>
            <img
              src={
                item.kind === 'feather'
                  ? MASTER_ASSETS.peacockFeather
                  : MASTER_ASSETS.krishnaFlute
              }
              alt=""
              className={`${styles.motif} ${
                item.kind === 'feather' ? styles.featherMotif : styles.fluteMotif
              } ${isRight ? styles.mirrored : ''}`}
              style={{ animationDelay: `${idx * 1.15}s` }}
            />
            {idx < RAIL_MOTIFS.length - 1 && <span className={styles.goldDiamond} />}
          </React.Fragment>
        ))}
        <span className={styles.hairline} />
      </aside>
    );
  };

  return (
    <>
      {renderRail('left')}
      {renderRail('right')}
    </>
  );
};
