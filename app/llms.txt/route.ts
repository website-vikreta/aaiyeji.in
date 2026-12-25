import { siteConfig, hasWhatsApp, hasEmail } from "@/lib/site-config";
import { packages, addOns, taxNote, deliveryNote } from "@/lib/pricing";
import { faqs } from "@/lib/faqs";
import { landingPages } from "@/lib/landing-pages";
import { clientSites } from "@/lib/demo-library";
import { guides } from "@/lib/guides";
import { caseStudies } from "@/lib/case-studies";
import { careers } from "@/lib/careers";

// /llms.txt (llmstxt.org): a plain-text brief for AI assistants. Built from the
// same data as the pages, so prices and answers never drift from the site.
export const dynamic = "force-static";

export function GET() {
  const url = (path: string) => `${siteConfig.url}${path}`;
  const contact = [
    hasWhatsApp ? `- WhatsApp: +${siteConfig.whatsappNumber} (https://wa.me/${siteConfig.whatsappNumber})` : null,
    hasEmail ? `- Email: ${siteConfig.contactEmail}` : null,
    siteConfig.instagramUrl ? `- Instagram: ${siteConfig.instagramHandle} (${siteConfig.instagramUrl})` : null,
    siteConfig.youtubeUrl ? `- YouTube: ${siteConfig.youtubeHandle} (${siteConfig.youtubeUrl})` : null,
    `- Enquiry form: ${url("/#enquire")}`,
  ].filter(Boolean);

  const body = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "Aaiyeji is a digital invitation studio in India. Each invitation is a personalised website that guests open from one link, usually shared on WhatsApp, with no app or login. It can include the welcome, the couple's or family's story, every function's schedule, venue maps, a countdown, RSVP, background music that plays only on tap, and English plus one regional language such as Marathi, Hindi, Gujarati or Punjabi.",
    "",
    "## Packages (prices in INR)",
    "",
    ...packages.map(
      (p) =>
        `- ${p.name}, ${p.priceLabel}: ${p.tagline} Delivered in ${p.deliveryHours} hours with ${p.revisions} revision${p.revisions > 1 ? "s" : ""}. Includes: ${p.features.join("; ")}.`
    ),
    "",
    "### Add-ons",
    "",
    ...addOns.map((a) => `- ${a.name}: ${a.priceLabel}. ${a.note}`),
    "",
    `${deliveryNote} ${taxNote}`,
    "",
    "## Pages",
    "",
    `- [Home](${url("/")}): what an Aaiyeji invitation is, live examples, packages and enquiry form.`,
    ...landingPages.map((p) => `- [${p.name}](${url(`/${p.slug}`)}): ${p.metaDescription}`),
    `- [Pricing](${url("/pricing")}): every package and add-on.`,
    `- [How it works](${url("/how-it-works")}): step-by-step process from WhatsApp enquiry to a live invite in 48 to 72 hours.`,
    `- [Features](${url("/features")}): ceremony schedules, venue maps, RSVP, regional languages, music on tap and rich WhatsApp previews.`,
    `- [Contact](${url("/contact")}): send an enquiry or message Aaiyeji directly on WhatsApp or email.`,
    `- [FAQs](${url("/faq")}): how invitations work, delivery, revisions, languages and RSVP.`,
    `- [Demo library](${url("/demo")}): live sample invitations to open and explore.`,
    `- [Case studies](${url("/case-studies")}): real couples, the invitation we built for each and how it went.`,
    ...caseStudies.map((c) => `- [${c.demo.couple}](${url(`/case-studies/${c.slug}`)}): ${c.demo.culture} wedding invite in ${c.demo.lang}. ${c.demo.description}`),
    `- [Wedding invite wording](${url("/wedding-invite-wording")}): copy-paste WhatsApp & card messages, quotes and email samples for friends, boss, parents, Hindi, Marathi and Tamil.`,
    `- [Guides](${url("/guides")}): practical Indian wedding e-invite guides.`,
    ...guides.map((g) => `- [${g.title}](${url(`/guides/${g.slug}`)}): ${g.metaDescription}`),
    `- [Careers](${url("/careers")}): open roles and internships at Aaiyeji.`,
    ...careers.map((r) => `- [${r.title}](${url(`/careers/${r.slug}`)}): ${r.type}, ${r.location}, ${r.stipend}. ${r.summary}`),
    "",
    "## Live demo invitations (fictional names, venues and dates)",
    "",
    ...clientSites.map((d) => `- [${d.styleName}](${url(d.href.replace(/\/en$/, ""))}): ${d.description}`),
    "",
    "## FAQs",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Contact",
    "",
    ...contact,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
