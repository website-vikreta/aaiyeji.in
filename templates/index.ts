import * as envelope from "./envelope/invite";
import type { EnvelopeInvite } from "./envelope/types";
import * as pichwai from "./pichwai/invite";
import type { PichwaiInvite } from "./pichwai/types";

// One entry per design. An invite picks one with `template: "<key>"`.
// Each design exports: Invite (the page), css (its stylesheet in public/templates), fonts, icon, themeColor.
// CSS stays a plain file (not an import) so an invite only downloads its own design's styles.
export const templates = { envelope, pichwai };
export type Invite = EnvelopeInvite | PichwaiInvite;
