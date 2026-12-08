import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/home/hero";
import { InvitationShowcase } from "@/components/home/invitation-showcase";
import { Occasions } from "@/components/home/occasions";
import { Features } from "@/components/home/features";
import { GuestPersonalisation } from "@/components/home/guest-personalisation";
import { Process } from "@/components/home/process";
import { Pricing } from "@/components/home/pricing";
import { Trust } from "@/components/home/trust";
import { Faqs } from "@/components/home/faqs";
import { EnquirySection } from "@/components/home/enquiry-section";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/site-config";
import { faqs } from "@/lib/faqs";
import { pageMetadata, graph, webPageNode, serviceNode, faqNode } from "@/lib/seo";

// Keyword-led for search results; the tagline stays as the on-page headline.
const title = `${siteConfig.name} | Digital Wedding & Event Invitation Websites`;
const homeDescription =
  "Personalised digital invitation websites for weddings and family celebrations: one WhatsApp link with every function, venue maps and RSVP. From ₹999.";

export const metadata = pageMetadata({
  title,
  description: homeDescription,
  path: "/",
  keywords: [
    "digital invitation",
    "wedding invitation website",
    "online wedding invitation India",
    "WhatsApp wedding invitation",
    "personalised invitation link",
    "e-invite",
    "Aaiyeji",
  ],
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path: "/", name: title, description: homeDescription }),
          serviceNode({ path: "/", name: "Digital invitation websites", description: siteConfig.description }),
          faqNode("/", faqs)
        )}
      />
      <SiteHeader />
      <main id="main">
        <Hero />
        <InvitationShowcase />
        <Occasions />
        <Features />
        <GuestPersonalisation />
        <Process />
        <Pricing />
        <Trust />
        <Faqs />
        <EnquirySection />
      </main>
      <SiteFooter />
    </>
  );
}
