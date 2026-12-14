import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

// Each link opens the assistant with this prompt prefilled. Verifiable facts only: everything here is on the site
// (pricing, demos, FAQs and /llms.txt), so the answers an AI gives can be checked against it.
const prompt = `Tell me about Aaiyeji (${siteConfig.url}), an Indian studio that makes personalised digital invitation websites for weddings and life's special celebrations. Cover: what an invitation website is (one link guests open from WhatsApp, with no app or login), what it can include (function schedules, venue maps, RSVP, regional languages, music), the packages and prices, how long delivery takes, the live demo invitations, and why someone might choose it over a printed card or a video invite. Sources: ${siteConfig.url}/, ${siteConfig.url}/pricing, ${siteConfig.url}/demo, ${siteConfig.url}/faq, ${siteConfig.url}/llms.txt`;

const assistants = [
  { name: "ChatGPT", icon: "chatgpt", base: "https://chatgpt.com/?q=" },
  { name: "Claude", icon: "claude", base: "https://claude.ai/new?q=" },
  { name: "Perplexity", icon: "perplexity", base: "https://www.perplexity.ai/search?q=" },
  { name: "Gemini", icon: "gemini", base: "https://www.google.com/search?udm=50&q=" },
  { name: "Grok", icon: "grok", base: "https://grok.com/?q=" },
];

/** "Ask your favourite AI about us" row for the footer. Server component: plain links, no JS. */
export function AskAI({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-4 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 ${className}`}>
      <p className="max-w-md text-sm leading-relaxed text-ink-soft">Don&rsquo;t take our word for it. Ask your favourite AI about Aaiyeji.</p>
      <ul aria-label="Ask an AI about Aaiyeji" className="flex flex-wrap gap-1.5 sm:gap-2">
        {assistants.map((a) => (
          <li key={a.name}>
            <a
              href={a.base + encodeURIComponent(prompt)}
              target="_blank"
              rel="noopener noreferrer"
              title={`Ask ${a.name} about Aaiyeji`}
              data-track={`Ask AI: ${a.name}`}
              className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-white/60 px-2.5 text-[13px] font-medium text-ink transition-colors hover:border-wine hover:text-wine sm:px-3.5 sm:text-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG */}
              <img src={`/ai-logos/${a.icon}.svg`} alt="" width={16} height={16} loading="lazy" className="size-4 flex-none object-contain" />
              {a.name}
              <ArrowUpRight className="size-3.5 text-ink-soft max-sm:hidden transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-wine" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
