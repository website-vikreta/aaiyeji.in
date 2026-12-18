import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { Contact } from "@/components/site/sections/closing";
import { Reels } from "@/components/site/sections/reels";
import { Faq } from "@/components/site/sections/faq";
import { Instagram } from "@/components/site/sections/instagram";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { featuredFaqs as faqs } from "@/lib/faqs";
import { pageMetadata, graph, webPageNode, faqNode, breadcrumbNode } from "@/lib/seo";
import { signaturePrice, royalPrice } from "@/lib/pricing";

const path = "/contact";
const title = "Contact Aaiyeji | Start Your Digital Invitation on WhatsApp or Email";
const description =
  `Send an enquiry for your digital wedding or family invitation website. Tell us your names, dates, functions and preferred design for a clear quote in ${signaturePrice}–${royalPrice}.`;

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "contact Aaiyeji",
    "order digital wedding invitation India",
    "WhatsApp wedding invite enquiry",
    "Aaiyeji support",
  ],
  absoluteTitle: true,
});

const crumbs: [string, string][] = [
  ["Home", "/"],
  ["Contact", path],
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description, breadcrumb: true }),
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
                  Start your invitation with us.
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">
                  Share your celebration dates, functions and preferred design below. We reply personally on WhatsApp with ideas and a transparent quote before you book.
                </p>
              </div>
            </Container>
          </section>
          <Contact />
          <Reels />
          <Faq items={faqs} />
          <Instagram />
        </main>
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
