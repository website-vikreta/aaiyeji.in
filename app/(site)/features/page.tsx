import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { PageEnd } from "@/components/site/sections/page-end";
import { FeaturesVertical } from "@/components/site/features-vertical";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { getFaqs } from "@/lib/faqs";
import { pageMetadata, graph, webPageNode, serviceNode, faqNode, breadcrumbNode } from "@/lib/seo";

const path = "/features";
const title = "Digital Wedding Invite Features | Maps, RSVP, Regional Languages & Music";
const description =
  "Explore Aaiyeji invitation website features: multi-function schedules, Google Maps directions, guest-count RSVP, English + regional language toggle, music on tap, WhatsApp previews, plus a matching invitation video and card.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "digital wedding invite features",
    "wedding invitation with RSVP and Google Maps",
    "bilingual Indian wedding website",
    "WhatsApp wedding invite link preview",
    "wedding invitation video and card",
  ],
  absoluteTitle: true,
});

const faqs = getFaqs(["functions", "rsvp", "languages", "music", "invitation-video", "invitation-card", "family-links", "how-guests-open"]);

const crumbs: [string, string][] = [
  ["Home", "/"],
  ["Features", path],
];

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description, breadcrumb: true }),
          serviceNode({ path, name: "Digital invitation website features", description }),
          breadcrumbNode(path, crumbs),
          faqNode(path, faqs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main">
          <section>
            <Container className="pb-4 pt-28 sm:pt-36">
              <Breadcrumbs crumbs={crumbs} />
              <div className="mx-auto mt-8 max-w-3xl text-center">
                <h1 className="font-display text-[2.5rem] font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[4rem]">
                  Every detail your guests actually need.
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">
                  No 15 MB PDFs, no blurry images, no app to install. Every function schedule, Google Maps venue pin, RSVP reply card and regional language switch lives inside one clean link.
                </p>
              </div>
            </Container>
          </section>
          <FeaturesVertical />
          <PageEnd faqs={{ items: faqs, title: "Feature questions, answered.", description: "Languages, RSVP tracking, maps, music, video and card." }} />
        </main>
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
