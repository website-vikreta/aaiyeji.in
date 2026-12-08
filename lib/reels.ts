export type Reel = {
  /** Vertical media in /public/reels: a video ("/reels/swanandi.mp4", keep under ~4 MB) or a photo ("/reels/swanandi.jpg"). */
  src: string;
  /** Still shown before a video loads. */
  poster?: string;
  /** The reel or post on Instagram. */
  href?: string;
  /** Names on the card, e.g. "Swanandi & Aarav". */
  title: string;
  /** e.g. "Bride and groom". */
  relation?: string;
  /** Only the person's own words, with their consent. */
  quote?: string;
};

/** Our own reels and real client photos. The section stays hidden while this is empty. */
export const reels: Reel[] = [];
