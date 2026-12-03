/** Text every template must have, per language (used for the page title, share card and language link). */
export type InviteText = {
  title: string;
  desc: string;
  /** share card, path inside the invite's public folder (e.g. "images/og-cover.jpg") */
  ogImage: string;
  /** label of the footer link to the other language */
  switchLabel: string;
};
