/**
 * Open roles. To add a role, add an entry here: /careers, /careers/{slug},
 * the sitemap and the application email all read from this list.
 */

export type CareerRole = {
  slug: string;
  title: string;
  type: string;
  duration: string;
  location: string;
  stipend: string;
  /** Numeric monthly stipend in INR for JobPosting structured data. */
  stipendInr?: number;
  datePosted: string;
  openings: number;
  summary: string;
  isNew: boolean;
  isUrgent: boolean;
  skills: string[];
  responsibilities: string[];
  requirements: string[];
};

export const careers: CareerRole[] = [
  {
    slug: "social-media-growth-intern",
    title: "Social Media Growth Intern",
    type: "Internship",
    duration: "3 months",
    location: "Remote / hybrid",
    stipend: "₹1,500 / month",
    stipendInr: 1500,
    datePosted: "2026-12-14",
    openings: 2,
    summary:
      "Help grow Aaiyeji on Instagram. You will plan and make content for our page and learn how organic growth works on real projects.",
    isNew: true,
    isUrgent: true,
    skills: [
      "Instagram content",
      "Trend research",
      "Hooks and captions",
      "Audience engagement",
      "Organic growth",
      "AI tools",
    ],
    responsibilities: [
      "Make reels and posts for Aaiyeji's Instagram",
      "Find trends and formats that suit wedding and family invites",
      "Write hooks and captions that get people to stop and read",
      "Reply to comments and messages",
      "Track what works and share simple weekly numbers",
    ],
    requirements: [
      "Students and freshers are welcome",
      "You use Instagram daily and know what makes a reel work",
      "Comfortable with AI tools like ChatGPT, Gemini or Claude",
      "Good communication and research skills",
      "Self-motivated and happy to learn",
    ],
  },
];

/**
 * Largest resume PDF. Netlify caps a function request at 6 MB and binary bodies are
 * base64-encoded on the way in (about 4/3 larger), so 4 MB is the safe ceiling.
 */
export const MAX_RESUME_MB = 4;
export const MAX_RESUME_BYTES = MAX_RESUME_MB * 1024 * 1024;

export function getCareerRole(slug: string) {
  return careers.find((role) => role.slug === slug);
}
