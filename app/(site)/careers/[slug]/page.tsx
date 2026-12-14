import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { CareerShare } from "@/components/site/careers/career-share";
import { CareerApplyForm } from "@/components/site/careers/career-apply-form";
import { Reveal } from "@/components/site/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { careers, getCareerRole } from "@/lib/careers";
import { pageMetadata, graph, webPageNode, breadcrumbNode } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return careers.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = getCareerRole((await params).slug);
  if (!role) return {};
  return pageMetadata({
    title: `${role.title} — Careers`,
    description: role.summary,
    path: `/careers/${role.slug}`,
    keywords: [role.title, "Aaiyeji careers", "social media internship", "Instagram internship", "remote internship India"],
  });
}

export default async function CareerRolePage({ params }: Props) {
  const role = getCareerRole((await params).slug);
  if (!role) notFound();

  const path = `/careers/${role.slug}`;
  const crumbs: [string, string][] = [
    ["Home", "/"],
    ["Careers", "/careers"],
    [role.title, path],
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: `${role.title} — Careers at Aaiyeji`, description: role.summary, breadcrumb: true }),
          breadcrumbNode(path, crumbs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main">
          <section className="px-5 pb-10 pt-28 sm:pt-36">
            <div className="mx-auto max-w-6xl">
              <Link href="/careers" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink">
                <ArrowLeft className="size-4" aria-hidden="true" /> Back to careers
              </Link>

              <div className="mt-8 flex flex-wrap items-center gap-2">
                {role.isNew && (
                  <span className="rounded-full bg-marigold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink">New</span>
                )}
                {role.isUrgent && (
                  <span className="rounded-full bg-coral px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">Hiring urgently</span>
                )}
                <span className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink-soft">
                  {role.type} · {role.openings} openings
                </span>
              </div>

              <h1 className="mt-5 max-w-5xl font-display text-[2.75rem] font-medium leading-[0.98] tracking-[-0.05em] text-ink sm:text-6xl lg:text-[5rem]">
                {role.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-soft sm:text-lg">
                {role.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-ink">
                <span>{role.salary}</span>
                <span aria-hidden="true" className="text-ink-soft/40">·</span>
                <span>{role.openings} positions available</span>
                <span aria-hidden="true" className="text-ink-soft/40">·</span>
                <span className="text-ink-soft">{role.type} · {role.duration} · {role.location}</span>
              </div>

              <CareerShare role={role} className="mt-8" />
            </div>
          </section>

          <section className="px-5 pb-20 sm:pb-28">
            <div className="mx-auto max-w-6xl border-t border-line pt-10 sm:pt-14">
              <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.9fr)] lg:gap-16">
                <div className="space-y-12">
                  <Reveal>
                    <div data-reveal>
                      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">About the Internship</h2>
                      <div className="mt-5 space-y-4 text-[15px] leading-7 text-ink-soft sm:text-base sm:leading-8">
                        {role.about.map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </Reveal>

                  <Reveal>
                    <div data-reveal>
                      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">Prerequisites</h2>
                      <ul className="mt-5 space-y-3">
                        {role.prerequisites.map((item) => (
                          <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft sm:text-base">
                            <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-marigold" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  <Reveal>
                    <div data-reveal>
                      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">Skills You Will Work With</h2>
                      <ul className="mt-5 flex flex-wrap gap-2.5">
                        {role.skills.map((skill) => (
                          <li key={skill} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink/80">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  <div className="rounded-[1.75rem] border border-line bg-lilac/40 p-6 sm:p-8">
                    <p className="font-display text-2xl font-medium tracking-[-0.02em]">Sound like you?</p>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                      Send your application and we&apos;ll take it from there. A real person reads every one.
                    </p>
                    <a
                      href="#apply"
                      className="group mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-coral"
                    >
                      Apply for this role
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <aside className="lg:sticky lg:top-24 lg:self-start">
                  <CareerApplyForm role={role} />
                </aside>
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
