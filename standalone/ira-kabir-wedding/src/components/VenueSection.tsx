"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Compass, ExternalLink, MoonStar, Plane, Sparkles } from "lucide-react";
import { WEDDING_META } from "@/data/weddingData";
import { LaceDivider } from "./RoyalOrnament";

const CONCIERGE_TABS = [
  {
    id: "palace",
    label: "The Palace Grounds",
    icon: Sparkles,
    heading: "2,000 Feet Above the City Lights",
    body: "Known as the 'Mirror of the Sky', Taj Falaknuma Palace welcomes guests via horse-drawn carriages, marble staircases, Venetian chandeliers, and rose-strewn terraces overlooking all of Hyderabad.",
    highlights: [
      "101-Seat Banquet Hall & Venetian Chandelier Durbar",
      "The Rose Verandah overlooking twinkling city lights",
      "Private heritage walks & courtyard rosewater high tea",
    ],
  },
  {
    id: "travel",
    label: "Arrivals & Transfers",
    icon: Plane,
    heading: "Private Royal Chauffeur Hospitality",
    body: "Rajiv Gandhi International Airport (HYD) is a smooth 25-minute drive from the palace gates. Our hospitality desk greets every arrival with chilled rosewater towels and private fleet transfers.",
    highlights: [
      "Airport code: HYD (Shamshabad) — 25 mins to Palace Gate",
      "Private vintage & luxury sedans stationed 24/7",
      "Dedicated travel desk: concierge@iraandkabir.royal",
    ],
  },
  {
    id: "wardrobe",
    label: "Stay & Wardrobe",
    icon: Compass,
    heading: "February Evenings Under Starlit Skies",
    body: "Mid-February in Hyderabad offers sunlit 27°C afternoons and crisp 16°C evenings on the hilltop lawns. We suggest airy pastels by day and a pashmina shawl or velvet layer after dusk.",
    highlights: [
      "On-call saree draping, safa tying & garment steaming",
      "Preferred guest suite wing reserved until 10 Jan 2027",
      "Complimentary kids' storytelling & mehndi lounge",
    ],
  },
] as const;

export default function VenueSection() {
  const [activeTabId, setActiveTabId] =
    useState<(typeof CONCIERGE_TABS)[number]["id"]>("palace");

  const activeTab =
    CONCIERGE_TABS.find((t) => t.id === activeTabId) ?? CONCIERGE_TABS[0];

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-starlight-sky py-22 sm:py-28 text-porcelain"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-champagne/35 bg-white/5 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne-light">
            <MoonStar className="h-3.5 w-3.5 text-champagne-light" />
            Under the Hyderabad Stars
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-porcelain">
            {WEDDING_META.venueTitle}
          </h2>
          <p className="mt-1.5 font-editorial italic text-xl text-petal-soft">
            {WEDDING_META.venueSubtitle}
          </p>
          <LaceDivider className="mt-4 w-52 h-6" tone="light" />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Starlit Palace Panorama */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-champagne/35 shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/event-royal-mandap.webp"
                alt="Taj Falaknuma Palace lawn and rose mandap at twilight"
                fill
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 50%, rgba(15,19,38,0.85) 100%)",
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-light">
                    17.3313° N, 78.4673° E
                  </p>
                  <p className="text-sm font-medium text-porcelain">
                    {WEDDING_META.venueAddress}
                  </p>
                </div>
                <a
                  href={WEDDING_META.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-champagne-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-starlight-deep hover:bg-petal-soft transition-colors"
                >
                  Open Map
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Frosted Starlight Tabs */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap gap-2">
              {CONCIERGE_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                      active
                        ? "border-champagne-light bg-champagne-light text-starlight-deep shadow-md"
                        : "border-white/20 bg-white/5 text-porcelain/80 hover:border-champagne/60 hover:text-champagne-light"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-3xl border border-champagne/25 bg-white/8 p-7 sm:p-8 backdrop-blur-md">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-champagne-light">
                {activeTab.heading}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-porcelain/85 leading-relaxed">
                {activeTab.body}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                {activeTab.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-porcelain/90"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-petal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
