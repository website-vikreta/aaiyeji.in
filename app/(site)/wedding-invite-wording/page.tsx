import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { PageEnd } from "@/components/site/sections/page-end";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/site/ui";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { WordingExplorer } from "@/components/site/wording-explorer";
import { wordingFaqs } from "@/lib/wording";
import { pageMetadata, graph, webPageNode, articleNode, faqNode, breadcrumbNode } from "@/lib/seo";
import { signaturePrice } from "@/lib/pricing";

const path = "/wedding-invite-wording";
const title = "Wedding Invite Message, Quotes & Wording for WhatsApp (Friends, Boss, Hindi, Marathi, Tamil)";
const description =
  "Copy-paste Indian wedding invite messages, phrases and quotes for WhatsApp, SMS & email: wording for friends, boss, colleagues, parents, teachers, Hindi, Marathi and Tamil samples.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "wedding invite message for friends",
    "wedding invite sms for friends",
    "wedding invitation wordings to invite friends",
    "wedding invite quotes for friends",
    "wedding invite quotes for whatsapp",
    "wedding invite phrases",
    "wedding invitation invite wording",
    "wedding card invite wording",
    "wedding ceremony invite wording",
    "wedding invite text sample",
    "modern wedding invite wording",
    "wedding invite message to boss",
    "wedding invite for office colleagues",
    "wedding invite message from parents",
    "we cordially invite you to our wedding quotes",
    "wedding invite mail sample",
    "wedding invite subject line",
    "wedding invite dress code wording",
    "tamil wedding invitation wordings to invite friends",
    "how to invite for wedding in hindi",
    "how to invite for wedding in marathi",
  ],
  absoluteTitle: true,
});

const crumbs: [string, string][] = [
  ["Home", "/"],
  ["Wedding Invite Wording", path],
];

export default function WeddingInviteWordingPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description, breadcrumb: true }),
          articleNode({ path, headline: title, description }),
          breadcrumbNode(path, crumbs),
          faqNode(path, wordingFaqs)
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
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">Ready-to-copy templates</p>
                <h1 className="mt-3 font-display text-[2.4rem] font-medium leading-[1.03] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.75rem]">
                  Wedding invite wording &amp; WhatsApp messages
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">
                  Copy a warm wedding invite message, quote or email introduction for friends, your boss, teachers, office colleagues or parents in English, Hindi, Marathi or Tamil. Pair it with one Aaiyeji invitation link so guests see every function, dress code, venue map and RSVP without downloading a PDF.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <ButtonLink href="/demo">Explore live invite designs</ButtonLink>
                  <ButtonLink href="/wedding-invitation-website" variant="outline">
                    Wedding website packages ({signaturePrice})
                  </ButtonLink>
                </div>
              </div>
            </Container>
          </section>

          <section className="pb-16 sm:pb-20" aria-label="Wedding wording samples">
            <Container>
              <WordingExplorer />

              <div className="mt-14 rounded-[2rem] border border-line bg-white p-7 sm:p-10">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-xl">
                    <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                      Sending this on WhatsApp? Turn [Your Aaiyeji Link] into a real page.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                      Instead of sending 4 separate images and typing venue directions in chat, share one personalised website with haldi-to-reception timings, Google Maps, music on tap and RSVP. Ready in 48 to 72 hours from {signaturePrice}.
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-3">
                    <Link
                      href="/marathi-wedding-invitation"
                      className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line bg-cream px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                    >
                      Marathi invites
                    </Link>
                    <Link
                      href="/guides/how-to-send-wedding-invite-on-whatsapp"
                      className="inline-flex h-11 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-coral"
                    >
                      WhatsApp invite guide <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Container>
          </section>

          <PageEnd
            occasion="Wedding"
            faqs={{
              items: wordingFaqs,
              title: "Wedding wording questions, answered.",
              description: "Quick tips on WhatsApp invites, etiquette and what to include.",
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
