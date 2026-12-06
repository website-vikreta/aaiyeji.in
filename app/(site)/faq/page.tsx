import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Faqs } from "@/components/home/faqs";
import { EnquirySection } from "@/components/home/enquiry-section";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/lib/faqs";
import { landingPages } from "@/lib/landing-pages";
import { pageMetadata, graph, webPageNode, faqNode, breadcrumbNode } from "@/lib/seo";

const path = "/faq";
const title = "Digital Invitation FAQs | How Aaiyeji Invitations Work";
const description =
  "Answers about Aaiyeji digital invitation websites: how guests open them on WhatsApp, RSVP, regional languages, family links, music, delivery time, revisions and price.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["digital invitation FAQ", "how do e-invites work", "wedding website questions", "Aaiyeji FAQ"],
  absoluteTitle: true,
});

const crumbs: [string, string][] = [
  ["Home", "/"],
  ["FAQs", path],
];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description, breadcrumb: true }),
          breadcrumbNode(path, crumbs),
          faqNode(path, faqs)
        )}
      />
      <SiteHeader />
      <main id="main">
        <section className="bg-ivory bg-grain">
          <Container className="py-14 sm:py-20">
            <Breadcrumbs crumbs={crumbs} />
            <div className="mx-auto mt-8 max-w-3xl text-center">
              <h1 className="font-display text-[2.5rem] font-bold leading-[1.02] tracking-[-0.04em] text-deep sm:text-5xl lg:text-[4rem]">
                Digital invitation questions, answered
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">
                An Aaiyeji invitation is a personal website for your celebration that guests open from one
                WhatsApp link, with no app to install. Here is everything families ask before booking.
              </p>
            </div>
          </Container>
        </section>
        <Faqs title="Everything families ask." description="Tap a question to read the answer." />
        <section className="pb-14 sm:pb-16" aria-labelledby="faq-occasions-heading">
          <Container className="max-w-3xl text-center">
            <h2 id="faq-occasions-heading" className="font-display text-2xl font-semibold text-deep">
              Questions about a specific occasion?
            </h2>
            <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
              {landingPages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    className="inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm text-deep transition-colors hover:border-wine/40 hover:text-wine"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pricing"
                  className="inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm text-deep transition-colors hover:border-wine/40 hover:text-wine"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </Container>
        </section>
        <EnquirySection />
      </main>
      <SiteFooter />
    </>
  );
}
