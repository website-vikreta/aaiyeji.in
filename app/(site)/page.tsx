import { Nav } from "@/components/site/sections/nav";
import { Hero } from "@/components/site/sections/hero";
import { Features } from "@/components/site/sections/features";
import { Designs } from "@/components/site/sections/designs";
import { Packages } from "@/components/site/sections/packages";
import { HowItWorks } from "@/components/site/sections/how";
import { Statement } from "@/components/site/sections/closing";
import { PageEnd } from "@/components/site/sections/page-end";
import { Footer } from "@/components/site/sections/footer";
import { BackToTop } from "@/components/site/back-to-top";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/site-config";
import { featuredFaqs as faqs } from "@/lib/faqs";
import { pageMetadata, graph, webPageNode, serviceNode, faqNode } from "@/lib/seo";
import { signaturePrice } from "@/lib/pricing";

// Keyword-led for search results; the tagline stays as the on-page headline.
const title = `${siteConfig.name} | Digital Wedding & Event Invitation Websites`;
const homeDescription =
  `Personalised digital invitation websites for weddings and family celebrations: one WhatsApp link with every function, venue maps and RSVP. From ${signaturePrice}.`;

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
      <div className="studio">
      <SmoothScroll />
      <Nav />
      <main id="main">
        <Hero />
        <Statement />
        <Designs />
        <Packages />
        <HowItWorks />
        <Features />
        <PageEnd faqs={{ items: faqs }} />
      </main>
      <Footer />
      <EnquiryDialog />
      <BackToTop />
      </div>
    </>
  );
}
