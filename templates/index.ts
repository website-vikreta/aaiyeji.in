import * as demo from "./demo/invite";
import type { DemoInvite } from "./demo/types";
import * as envelope from "./envelope/invite";
import type { EnvelopeInvite } from "./envelope/types";
import * as pichwai from "./pichwai/invite";
import type { PichwaiInvite } from "./pichwai/types";

// One entry per design. An invite picks one with `template: "<key>"`.
// Each design exports: Invite (the page), css (its stylesheet in public/templates, fonts self-hosted in
// public/templates/fonts), icon, themeColor. The layout inlines that CSS, so an invite only gets its own design's styles.
// The demo design is a collection of full-page prototypes; each demo supplies its own inlined CSS.
export const templates = { envelope, pichwai, demo };
export type Invite = EnvelopeInvite | PichwaiInvite | DemoInvite;
