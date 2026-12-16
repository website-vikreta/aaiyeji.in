import type { Metadata } from "next";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { DesignGrid } from "@/components/site/design-grid";
import { PageEnd } from "@/components/site/sections/page-end";
import { DesignsHero } from "@/components/site/designs-hero";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Reveal } from "@/components/site/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { demos } from "@/lib/demos";
import { pageMetadata, graph, webPageNode, breadcrumbNode } from "@/lib/seo";

const demoTitle = "Wedding E-Invite Designs: Open a Live Invitation";
const demoDescription = `Open ${demos.length} live Aaiyeji wedding invitation websites: Marathi, Rajasthani, Tamil, Punjabi and Gujarati designs in English, Marathi and Hindi. Pick one and we'll make it yours.`;

export const metadata: Metadata = pageMetadata({
  title: demoTitle,
  description: demoDescription,
  path: "/demo",
  keywords: [
    "indian wedding e invite",
    "wedding e invite template",
    "whatsapp wedding invite template",
    "marathi wedding invite template",
    "digital wedding invitation designs",
    "Aaiyeji demos",
  ],
});

export default function DesignsPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path: "/demo", name: demoTitle, description: demoDescription, type: "CollectionPage", breadcrumb: true }),
          breadcrumbNode("/demo", [
            ["Home", "/"],
            ["Designs", "/demo"],
          ])
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main">
          <DesignsHero />

          <section
            aria-labelledby="all-title"
            className="mx-auto max-w-6xl px-5 pb-20 pt-4 sm:pb-28 sm:pt-8"
          >
            <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2
                data-reveal
                id="all-title"
                className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl"
              >
                Every design
              </h2>
              <p data-reveal data-delay="0.1" className="max-w-sm text-ink-soft">
                Demo names, dates and venues are made up. Every link is a real,
                working invitation.
              </p>
            </Reveal>
            <DesignGrid />
          </section>

          <PageEnd />
        </main>
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
