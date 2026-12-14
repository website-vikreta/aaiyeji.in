import { useState } from "react";
import { CalendarPlus, Menu, Share2, X } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { downloadWeddingIcs } from "@/lib/calendar";
import { shareInvitation } from "@/lib/share";

const NAV_LINKS = [
  { href: "#invitation", label: "Invitation" },
  { href: "#celebrations", label: "Functions" },
  { href: "#countdown", label: "Countdown" },
  { href: "#venue", label: "Venue" },
  { href: "#rsvp", label: "RSVP" },
];

interface SiteNavProps {
  onToast: (message: string) => void;
}

/**
 * Sticky light-cream Indian stationery navigation bar.
 */
export function SiteNav({ onToast }: SiteNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleShare = async () => {
    const result = await shareInvitation(false);
    if (result === "copied") {
      onToast("Invitation link copied to clipboard.");
    } else if (result === "shared") {
      onToast("Invitation shared.");
    }
  };

  const handleCalendar = () => {
    downloadWeddingIcs();
    onToast("Calendar file (.ics) downloaded.");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#4E1E22]/20 bg-[#F8E8CE]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#invitation"
          className="flex items-center gap-2.5 text-[#4E1E22] shrink-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4E1E22]/60 bg-[#F5C85B] font-serif text-xs font-semibold">
            A&amp;M
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight hidden sm:inline">
            {WEDDING_CONFIG.couple.displayNames}
          </span>
        </a>

        <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] text-[#4E1E22]/80 transition-colors hover:text-[#E96B4B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCalendar}
            className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border border-[#4E1E22]/45 bg-[#A9C6B5] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#4E1E22] transition-colors hover:bg-[#97B8A5]"
          >
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save Date</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border border-[#4E1E22]/45 bg-[#F4A7A9] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#4E1E22] transition-colors hover:bg-[#EE9497]"
            aria-label="Share invitation"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Share</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#4E1E22]/50 bg-[#F5C85B] text-[#4E1E22] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile sections"
          className="border-t border-[#4E1E22]/20 bg-[#F8E8CE] px-4 py-4 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2.5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl border border-[#4E1E22]/30 bg-[#F5C85B]/40 px-3 py-2 text-center text-xs font-bold uppercase tracking-[0.14em] text-[#4E1E22] hover:bg-[#F4A7A9]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              handleCalendar();
              setMobileOpen(false);
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#4E1E22]/35 bg-[#A9C6B5] px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#4E1E22]"
          >
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Calendar (.ics)</span>
          </button>
        </nav>
      )}
    </header>
  );
}
