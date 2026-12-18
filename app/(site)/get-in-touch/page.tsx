import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { BackToTop } from "@/components/site/back-to-top";
import { ContactRings } from "@/components/site/contact-rings";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { EnquiryForm } from "@/components/site/sections/enquiry-form";
import { Faq } from "@/components/site/sections/faq";
import { Footer } from "@/components/site/sections/footer";
import { Instagram } from "@/components/site/sections/instagram";
import { Nav } from "@/components/site/sections/nav";
import { Reels } from "@/components/site/sections/reels";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { featuredFaqs as faqs } from "@/lib/faqs";
import { packages, signaturePrice } from "@/lib/pricing";
import { faqNode, graph, pageMetadata, serviceNode, webPageNode } from "@/lib/seo";
import { email, whatsappHref } from "@/lib/site";
import { hasEmail, hasWhatsApp } from "@/lib/site-config";

const path = "/get-in-touch";
const title = "Get in Touch with Aaiyeji | Digital Wedding Invitation Enquiry";
const description =
  `Share a few quick details for your digital wedding or family invitation website and get ideas and a clear quote on WhatsApp from ${signaturePrice}.`;

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "book digital wedding invitation India",
    "get in touch Aaiyeji",
    "digital invitation WhatsApp quote",
    "custom wedding website enquiry",
  ],
  absoluteTitle: true,
});

const startingPrice = signaturePrice;
const fastestHours = packages[0]?.deliveryHours ?? 48;

export default function GetInTouchPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description }),
          serviceNode({ path, name: title, description }),
          faqNode(path, faqs),
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main">
          <section className="relative overflow-hidden bg-cream px-5 pb-16 pt-28 text-ink sm:pb-24 sm:pt-36">
            <ContactRings />
            <div className="relative z-10 mx-auto w-full max-w-2xl">
              <div className="text-center">
                <h1 className="font-display text-[2.2rem] font-medium leading-[1.04] tracking-[-0.03em] sm:text-5xl">
                  Let&apos;s make your invite
                </h1>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
                  A few details and we&apos;ll reply on WhatsApp with ideas and a clear quote.
                </p>
              </div>

              <EnquiryForm
                id="get-in-touch"
                idPrefix="git"
                occasion="Digital invitation"
                compact
                className="mt-7"
              />

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-xs text-ink-soft">
                <span>Starting {startingPrice}</span>
                <span aria-hidden="true">·</span>
                <span>First draft in {fastestHours} hrs</span>
                {(hasWhatsApp || hasEmail) && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      Prefer direct chat?{" "}
                      {hasWhatsApp ? (
                        <a
                          href={whatsappHref("Hi Aaiyeji! I'd like an invitation website.")}
                          target="_blank"
                          rel="noopener"
                          className="font-semibold text-ink underline decoration-coral underline-offset-4 hover:text-coral"
                        >
                          WhatsApp us
                        </a>
                      ) : (
                        <a
                          href={`mailto:${email}`}
                          className="font-semibold text-ink underline decoration-coral underline-offset-4 hover:text-coral"
                        >
                          Email us
                        </a>
                      )}
                    </span>
                  </>
                )}
              </div>
            </div>
          </section>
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
