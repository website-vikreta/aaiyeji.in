import * as envelope from "./envelope/invite";
import type { EnvelopeInvite } from "./envelope/types";
import * as pichwai from "./pichwai/invite";
import type { PichwaiInvite } from "./pichwai/types";

// One entry per design. An invite picks one with `template: "<key>"`.
// Each design exports: Invite (the page), css (its stylesheet in public/templates, fonts self-hosted in
// public/templates/fonts), icon, themeColor. The layout inlines that CSS, so an invite only gets its own design's styles.
export const templates = { envelope, pichwai };
export type Invite = EnvelopeInvite | PichwaiInvite;
