"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, MapPin, Plane, Sparkles, Utensils } from "lucide-react";
import { PUNJABI_META } from "@/data/punjabiWeddingData";
import { PhulkariDiamondDivider } from "./PunjabiOrnament";

const TABS = [
  {
    id: "feast",
    label: "Royal Punjabi Feast",
    icon: Utensils,
    heading: "Served With Full Hearts & Pure Ghee",
    body: "No Punjabi celebration is complete without unforgettable flavours! From crisp morning kulchas to midnight tandoori bites and warm saffron jalebis, our chefs have curated heritage Amritsari kitchens across every lawn.",
    points: [
      "Amritsari Aloo Kulcha, Chole & Chilled Kulhad Lassi",
      "Winter Special: Makki di Roti, Sarson da Saag & White Makhan",
      "Midnight Dhol Bar: Crispy Kesar Jalebi, Rabri & Masala Chai",
    ],
  },
  {
    id: "venue",
    label: "The Amritsar Estate",
    icon: MapPin,
    heading: "Taj Swarna & The Phulkari Bagh",
    body: "Set amidst lush heritage lawns in the golden city of Amritsar—just minutes from Sri Harmandir Sahib (Golden Temple)—the estate pairs warm brick courtyards with grand pillared banquet halls.",
    points: [
      "15 mins from Sri Guru Ram Dass Jee International Airport (ATQ)",
      "Morning shuttle visits arranged for Golden Temple darshan",
      "Heated open-air courtyards for crisp November evenings",
    ],
  },
  {
    id: "hospitality",
    label: "Safas, Juttis & Travel",
    icon: Plane,
    heading: "Punjabi Mehmaan-Nawazi (Hospitality)",
    body: "Bring your dancing shoes and warm smiles—we'll take care of every traditional flourish so every guest feels part of the Gill & Sandhu family.",
    points: [
      "On-site Turban (Pagri / Safa) tying masters before Baraat",
      "Complimentary Phulkari Dupatta & embroidered Punjabi Jutti bar",
      "24/7 airport pickup & concierge: hospitality@meherandzorawar.punjab",
    ],
  },
] as const;

export default function VenueFeastSection() {
  const [activeId, setActiveId] = useState<(typeof TABS)[number]["id"]>("feast");
  const activeTab = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section
      id="feast"
      className="relative overflow-hidden bg-peacock-sapphire py-22 sm:py-28 text-khaddar"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-sarson px-4 py-1 text-[11px] font-bold uppercase tracking-[0.26em] text-ink">
            <Sparkles className="h-3.5 w-3.5" />
            Amritsar Hospitality
          </span>
          <h2 className="mt-3 font-festive text-4xl sm:text-5xl text-khaddar">
            Feast, Heritage &amp; Welcome
          </h2>
          <p className="mt-1.5 font-editorial italic text-xl text-sarson">
            {PUNJABI_META.venueTitle} · {PUNJABI_META.venueSubtitle}
          </p>
          <PhulkariDiamondDivider className="mt-4 w-52 h-6" />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Reception Feast Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] border-4 border-sarson shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/punjabi-baraat-feast.webp"
                alt="Evening Punjabi wedding banquet lawn glowing with brassware, marigolds, and chandeliers"
                fill
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(18,59,93,0.92) 100%)",
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-sarson">
                    Amritsar · Punjab
                  </p>
                  <p className="text-sm text-khaddar">{PUNJABI_META.venueAddress}</p>
                </div>
                <a
                  href={PUNJABI_META.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-sarson px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink hover:bg-khaddar transition-colors"
                >
                  Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Feast & Venue Tabs */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap gap-2">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveId(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                      active
                        ? "border-sarson bg-sarson text-ink shadow-md"
                        : "border-white/25 bg-white/10 text-khaddar hover:border-sarson"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-3xl bg-khaddar p-7 sm:p-8 text-ink shadow-xl">
              <h3 className="font-festive text-2xl sm:text-3xl text-jago-teal">
                {activeTab.heading}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-ink/85 leading-relaxed">
                {activeTab.body}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-jago-teal/15 pt-5">
                {activeTab.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-ink/90">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-phulkari" />
                    <span>{pt}</span>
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
