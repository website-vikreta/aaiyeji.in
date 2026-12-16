import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { PageEnd } from "@/components/site/sections/page-end";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { guides } from "@/lib/guides";
import { pageMetadata, graph, webPageNode, breadcrumbNode } from "@/lib/seo";

const path = "/guides";
const title = "Digital Wedding Invitation Guides | WhatsApp, Etiquette & Songs";
const description =
  "Practical Indian wedding e-invite guides: how to send invites on WhatsApp, website vs video vs Canva PDF, inviting foreign guests and picking background music.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "digital wedding invitation guide",
    "how to invite for wedding in whatsapp",
    "wedding e-invite tips",
    "wedding invite checklist",
  ],
  absoluteTitle: true,
});

const crumbs: [string, string][] = [
  ["Home", "/"],
  ["Guides", path],
];

export default function GuidesIndexPage() {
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
          <section>
            <Container className="pb-12 pt-28 sm:pt-36">
              <Breadcrumbs crumbs={crumbs} />
              <div className="mx-auto mt-8 max-w-3xl text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">Planning &amp; etiquette</p>
                <h1 className="mt-3 font-display text-[2.4rem] font-medium leading-[1.03] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.75rem]">
                  Guides for stress-free digital wedding invitations
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">
                  Everything families ask before sharing their invite on WhatsApp: choosing formats, inviting international guests, picking songs and writing warm messages.
                </p>
              </div>
            </Container>
          </section>

          <section className="pb-16 sm:pb-24" aria-label="All guides">
            <Container>
              <div className="grid gap-6 md:grid-cols-2">
                {guides.map((g) => (
                  <article key={g.slug} className="flex flex-col rounded-[1.75rem] border border-line bg-white p-7 transition-colors hover:border-coral/50">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-coral">
                      <span>{g.eyebrow}</span>
                      <span className="inline-flex items-center gap-1 font-normal normal-case tracking-normal text-ink-soft">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {g.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-medium leading-snug text-ink">
                      <Link href={`/guides/${g.slug}`} className="hover:underline hover:decoration-coral hover:underline-offset-4">
                        {g.title}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{g.lead}</p>
                    <div className="mt-6">
                      <Link
                        href={`/guides/${g.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral"
                      >
                        Read guide <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Link
                  href="/wedding-invite-wording"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  Copy WhatsApp wedding invite messages <ArrowRight className="size-4 text-coral" aria-hidden="true" />
                </Link>
              </div>
            </Container>
          </section>

          <PageEnd occasion="Wedding" />
        </main>
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
