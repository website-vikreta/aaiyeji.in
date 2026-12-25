import { demos, type Demo } from "./demos";
import { reels, type Reel } from "./reels";

/**
 * Real client weddings told as case studies at /case-studies/<slug>.
 * The design, features, languages and package come from `demos`; the place, photo and quote from `reels`.
 * Add only what the couple told us: an empty field hides its section. Rules: .ai/standards/case-studies.md.
 */
type Story = {
  /** Same slug as the couple's entry in lib/demos.ts (kind "client"). */
  slug: string;
  /** What the couple asked for, in a sentence or two. */
  brief?: string;
  /** What happened after it went out: real numbers or the couple's words only. */
  outcome?: string;
};

const stories: Story[] = [
  { slug: "leena-vijay" },
  { slug: "rutika-abhishek" },
  { slug: "dhaval-vaishali" },
  { slug: "vishal-bhakti" },
];

export type CaseStudy = Story & { demo: Demo; reel?: Reel };

export const caseStudies: CaseStudy[] = stories.map((s) => {
  const demo = demos.find((d) => d.slug === s.slug && d.kind === "client");
  if (!demo) throw new Error(`case-studies: "${s.slug}" is not a client in lib/demos.ts`);
  const reel = reels.find((r) => r.invite?.startsWith(`/to-${s.slug}-wedding`));
  return { ...s, demo, reel };
});

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
