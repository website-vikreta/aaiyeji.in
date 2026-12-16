/**
 * SEO for the Aaiyeji site (not the invitations, see standalone/):
 * page metadata and schema.org JSON-LD, built from the same data the pages
 * render (pricing, FAQs, site config) so search engines and AI assistants
 * always read the facts visitors see.
 */

import type { Metadata } from "next";
import { siteConfig, hasEmail, hasWhatsApp } from "@/lib/site-config";
import { packages } from "@/lib/pricing";
import type { Faq } from "@/lib/faqs";
import type { CareerRole } from "@/lib/careers";

const SITE = siteConfig.url;
const abs = (path: string) => `${SITE}${path}`;

export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
/** Stable raster logo for Google (needs >= 112px, not an SVG). */
export const LOGO_PATH = "/brand-assets/aaiyeji-logo-512.png";

export const isProduction = process.env.DEPLOY_CONTEXT === "production";

export const siteRobots: Metadata["robots"] = isProduction
  ? {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    }
  : { index: false, follow: false };

/**
 * Metadata for one site page. `title` goes through the layout template
 * ("{title} · Aaiyeji") unless `absoluteTitle` is set.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    robots: siteRobots,
  };
}

// ── JSON-LD nodes ────────────────────────────────────────────────────────────

type Node = Record<string, unknown>;

const india = { "@type": "Country", name: "India" };

/** Every page, the site and the organisation name the logo as their image, so AI assistants and search show the logo, not a screenshot. */
const logoImage = () => ({ "@type": "ImageObject", url: abs(LOGO_PATH), width: 512, height: 512 });

export function organizationNode(): Node {
  const sameAs = [siteConfig.instagramUrl, siteConfig.youtubeUrl].filter(Boolean);
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: "Aaiyeji.in",
    url: SITE,
    logo: logoImage(),
    image: logoImage(),
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    areaServed: india,
    knowsLanguage: ["en", "hi", "mr", "gu", "pa"],
    ...(hasEmail ? { email: siteConfig.contactEmail } : {}),
    ...(hasWhatsApp ? { telephone: `+${siteConfig.whatsappNumber}` } : {}),
    ...(hasWhatsApp || hasEmail
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Marathi"],
            ...(hasWhatsApp ? { telephone: `+${siteConfig.whatsappNumber}` } : {}),
            ...(hasEmail ? { email: siteConfig.contactEmail } : {}),
          },
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-IN",
    image: logoImage(),
    publisher: { "@id": ORG_ID },
  };
}

export function webPageNode({
  path,
  name,
  description,
  type = "WebPage",
  breadcrumb = false,
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "CollectionPage";
  breadcrumb?: boolean;
}): Node {
  const url = abs(path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    image: logoImage(),
    primaryImageOfPage: logoImage(),
    thumbnailUrl: abs(LOGO_PATH),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    ...(breadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  };
}

/** The invitation-website service, with every package as a priced INR offer. */
export function serviceNode({
  path,
  name,
  description,
  serviceType = "Digital invitation website",
}: {
  path: string;
  name: string;
  description: string;
  serviceType?: string;
}): Node {
  const url = abs(path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name,
    serviceType,
    description,
    image: logoImage(),
    provider: { "@id": ORG_ID },
    areaServed: india,
    offers: packages.map((p) => ({
      "@type": "Offer",
      name: `${p.name} package`,
      description: `${p.tagline} Delivered in ${p.deliveryHours} hours with ${p.revisions} revision${p.revisions > 1 ? "s" : ""}.`,
      price: p.price,
      priceCurrency: "INR",
      url: `${SITE}/pricing`,
    })),
  };
}

export function faqNode(path: string, items: Faq[]): Node {
  return {
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleNode({
  path,
  headline,
  description,
  datePublished = "2026-12-15",
  dateModified = "2026-12-15",
}: {
  path: string;
  headline: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
}): Node {
  const url = abs(path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    inLanguage: "en-IN",
    datePublished,
    dateModified,
    image: logoImage(),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@id": `${url}#webpage` },
  };
}

/** crumbs: [name, path][] starting at Home. */
export function breadcrumbNode(path: string, crumbs: [string, string][]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(path)}#breadcrumb`,
    itemListElement: crumbs.map(([name, p], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(p),
    })),
  };
}

export function jobPostingNode(role: CareerRole): Node {
  const path = `/careers/${role.slug}`;
  const description = [
    role.summary,
    `Responsibilities: ${role.responsibilities.join("; ")}.`,
    `Requirements: ${role.requirements.join("; ")}.`,
  ].join(" ");
  return {
    "@type": "JobPosting",
    "@id": `${abs(path)}#job`,
    title: role.title,
    description,
    datePosted: role.datePosted,
    employmentType: role.type.toLowerCase().includes("intern") ? "INTERN" : "FULL_TIME",
    hiringOrganization: { "@id": ORG_ID },
    jobLocationType: "TELECOMMUTE",
    applicantLocationRequirements: india,
    url: abs(path),
    ...(role.stipendInr
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "INR",
            value: {
              "@type": "QuantitativeValue",
              value: role.stipendInr,
              unitText: "MONTH",
            },
          },
        }
      : {}),
  };
}

export function graph(...nodes: Node[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
