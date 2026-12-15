import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { PageEnd } from "@/components/site/sections/page-end";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { guides, getGuide } from "@/lib/guides";
import { pageMetadata, graph, webPageNode, articleNode, faqNode, breadcrumbNode } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
    keywords: guide.keywords,
    absoluteTitle: true,
  });
}

export default async function GuideDetailPage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const crumbs: [string, string][] = [
    ["Home", "/"],
    ["Guides", "/guides"],
    [guide.eyebrow, path],
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: guide.metaTitle, description: guide.metaDescription, breadcrumb: true }),
          articleNode({ path, headline: guide.title, description: guide.metaDescription }),
          breadcrumbNode(path, crumbs),
          faqNode(path, guide.faqs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main">
          <article>
            <Container className="pb-10 pt-28 sm:pt-36">
              <div className="space-y-4">
                <Breadcrumbs crumbs={crumbs} />
                <Link href="/guides" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink">
                  <ArrowLeft className="size-4" aria-hidden="true" /> All guides
                </Link>
              </div>

              <div className="mx-auto mt-8 max-w-3xl">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-coral">
                <span>{guide.eyebrow}</span>
                <span className="inline-flex items-center gap-1 font-normal normal-case tracking-normal text-ink-soft">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {guide.readTime}
                </span>
              </div>

              <h1 className="mt-3 font-display text-[2.2rem] font-medium leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl">
                {guide.title}
              </h1>

              <p className="mt-6 rounded-[1.5rem] border border-line bg-white p-6 text-[15px] leading-relaxed text-ink/85 sm:text-lg">
                {guide.lead}
              </p>

              <div className="mt-10 space-y-10">
                {guide.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                      {section.heading}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-soft sm:text-base">{section.body}</p>
                    {section.bullets && (
                      <ul className="mt-4 space-y-2.5">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85 sm:text-base">
                            <Check className="mt-1 size-4 shrink-0 text-sage" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              <div className="mt-12 rounded-[1.75rem] border border-line bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-ink">Next steps</h2>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {guide.relatedLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-coral hover:text-coral"
                      >
                        {link.label} <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </Container>
          </article>

          <PageEnd
            occasion="Wedding"
            faqs={{
              items: guide.faqs,
              title: "Questions on this guide.",
              description: "Quick answers before you create your invitation website.",
            }}
          />
        </main>
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
