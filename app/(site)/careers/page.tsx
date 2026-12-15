import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { CareerList } from "@/components/site/careers/career-list";
import { Reveal } from "@/components/site/reveal";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { careers } from "@/lib/careers";
import { email, whatsappHref } from "@/lib/site";
import { hasEmail, hasWhatsApp } from "@/lib/site-config";
import { pageMetadata, graph, webPageNode, breadcrumbNode } from "@/lib/seo";

const path = "/careers";
const title = "Careers at Aaiyeji | Open Roles & Internships";
const description =
  "Explore careers at Aaiyeji, including a Social Media Growth Intern role in Instagram content, trend research and audience growth. Flexible, remote-friendly internships.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["Aaiyeji careers", "Aaiyeji internship", "social media internship", "Instagram internship India", "digital marketing internship"],
  absoluteTitle: true,
});

const crumbs: [string, string][] = [
  ["Home", "/"],
  ["Careers", path],
];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description, type: "CollectionPage", breadcrumb: true }),
          breadcrumbNode(path, crumbs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main">
          <section className="relative overflow-hidden px-5 pb-12 pt-28 sm:pb-14 sm:pt-36">
            <div className="mx-auto max-w-6xl">
              <div className="mb-6 flex justify-start">
                <Breadcrumbs crumbs={crumbs} />
              </div>
              <div className="grid gap-8 border-b border-line pb-10 md:grid-cols-[1fr_0.85fr] md:items-end md:gap-16">
                <div>
                  <h1 className="font-display text-[4rem] font-medium leading-[0.9] tracking-[-0.055em] text-ink sm:text-7xl lg:text-[7rem]">
                    Careers
                  </h1>
                </div>
                <p className="max-w-md text-[15px] leading-relaxed text-ink-soft sm:text-lg">
                  We&apos;re a small, hands-on studio building digital invitations that families keep. If you care about craft, culture and the internet, and want your work to be seen, you&apos;ll feel at home here.
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="open-roles-title" className="px-5 pb-20 pt-10 sm:pb-28 sm:pt-14">
            <div className="mx-auto max-w-6xl">
              <Reveal>
                <div data-reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <h2 id="open-roles-title" className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
                    Open Roles
                  </h2>
                  <p className="max-w-md text-sm leading-relaxed text-ink-soft sm:text-right">
                    All roles are flexible and available in hybrid and remote formats.
                  </p>
                </div>
              </Reveal>

              <div className="mt-8">
                <CareerList
                  roles={careers}
                  aside={
                    (hasEmail || hasWhatsApp) && (
                      <div className="flex h-full flex-col justify-between rounded-[1.75rem] bg-plum p-6 text-white sm:p-8">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-marigold">Open application</p>
                          <h3 className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-4xl">
                            Nothing fits yet?
                          </h3>
                          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
                            We&apos;re always happy to meet people who care about the details. Say hello, we read everything.
                          </p>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                          {hasEmail && (
                            <a
                              href={`mailto:${email}`}
                              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
                            >
                              Email us
                              <ArrowRight className="size-4" aria-hidden="true" />
                            </a>
                          )}
                          {hasWhatsApp && (
                            <a
                              href={whatsappHref("Hi Aaiyeji! I'd like to talk about a career at Aaiyeji.")}
                              target="_blank"
                              rel="noopener"
                              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cream px-5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-marigold"
                            >
                              WhatsApp us
                              <ArrowRight className="size-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    )
                  }
                />
              </div>
            </div>
          </section>
        </main>
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
