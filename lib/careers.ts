/**
 * Open roles at Aaiyeji. Hardcoded for now: the careers pages read everything
 * from here, so adding a second opening later is a data change, not a rebuild
 * of the page. Job copy is kept verbatim from the brief.
 */

export type CareerRole = {
  slug: string;
  title: string;
  type: string;
  openings: number;
  duration: string;
  location: string;
  salary: string;
  summary: string;
  isNew: boolean;
  isUrgent: boolean;
  about: string[];
  prerequisites: string[];
  skills: string[];
};

export const careers: CareerRole[] = [
  {
    slug: "social-media-growth-intern",
    title: "Social Media Growth Intern",
    type: "Internship",
    openings: 2,
    duration: "3 months",
    location: "Remote / hybrid",
    salary: "₹1,500 per month",
    summary:
      "Join Aaiyeji as a Social Media Growth Intern for 3 months. Create engaging Instagram content, research trends, and develop audience growth strategies. Freshers can apply. You will gain hands-on experience in social media management, Instagram content strategy, and AI-powered content tools, and build your portfolio on real brand-building projects.",
    isNew: true,
    isUrgent: true,
    about: [
      "Aaiyeji is a digital solutions platform focused on helping businesses establish and grow their online presence, working across website development, digital marketing, branding, and technology-driven solutions. We are looking for a creative and enthusiastic Social Media Growth Intern who understands social media trends, enjoys creating engaging content, and knows how to grow an audience organically, especially on Instagram.",
      "The intern will create engaging and relevant content for Instagram and other social media platforms. Research trending topics, viral content formats, reels, and industry-related updates. Understand and apply Instagram's algorithm to improve organic reach and engagement. Write compelling hooks, captions, and content ideas that grab audience attention. Identify relevant Instagram creators, pages, communities, and content resources for inspiration and collaboration. Understand audience behaviour and develop strategies to increase interactions, followers, and engagement. Actively engage with the audience through comments, replies, and meaningful interactions. Explore and use AI tools to generate content ideas, improve workflows, and support content creation. Monitor social media performance and identify opportunities for growth.",
      "This internship is ideal for students, freshers, and aspiring digital marketers who are passionate about Instagram, regularly explore trends, and enjoy experimenting with new AI tools and creative content strategies. Stay updated with the latest Instagram features, trends, and social media best practices.",
      "Join Aaiyeji and learn how to turn creative content into meaningful social media growth!",
    ],
    prerequisites: [
      "Good understanding of Instagram and its algorithm",
      "Familiarity with AI tools such as ChatGPT, Gemini, Claude, or similar platforms",
      "Good communication and research skills",
      "Self-motivated, proactive, and willing to learn",
      "Students, freshers, and aspiring digital marketers can apply",
    ],
    skills: [
      "Instagram content creation",
      "Content research and creative thinking",
      "Writing attention-grabbing hooks and captions",
      "Audience engagement",
      "Organic growth strategies",
      "AI tools (ChatGPT, Gemini, Claude)",
      "Identifying trending content and adapting it creatively",
      "Communication",
      "Performance monitoring",
    ],
  },
];

export function getCareerRole(slug: string) {
  return careers.find((role) => role.slug === slug);
}
