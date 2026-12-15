"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { PUNJABI_RITUALS } from "@/data/punjabiWeddingData";
import { PhulkariDiamondDivider } from "./PunjabiOrnament";

export default function PunjabiRitualsSection() {
  const [selectedId, setSelectedId] = useState(PUNJABI_RITUALS[1].id);
  const activeRitual =
    PUNJABI_RITUALS.find((r) => r.id === selectedId) ?? PUNJABI_RITUALS[0];

  return (
    <section
      id="rituals"
      className="relative overflow-hidden bg-sarson-blockprint py-20 sm:py-26 text-ink"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-phulkari px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-marigold shadow-sm">
            Traditions &amp; Soul of Punjab
          </span>
          <h2 className="mt-3 font-festive text-4xl sm:text-5xl text-phulkari-deep">
            Our Sacred Punjabi Rituals
          </h2>
          <PhulkariDiamondDivider className="mt-3 w-52 h-6" />
          <p className="mt-3 font-editorial italic text-lg sm:text-xl text-ink/85">
            From Chooda &amp; Golden Kalire to Jago &amp; the Four Laavan—tap any
            rasam to explore its joyful meaning.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PUNJABI_RITUALS.map((ritual, idx) => {
              const active = ritual.id === activeRitual.id;
              return (
                <button
                  key={ritual.id}
                  type="button"
                  onClick={() => setSelectedId(ritual.id)}
                  className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer ${
                    active
                      ? "border-phulkari-deep bg-phulkari text-khaddar shadow-[0_18px_42px_rgba(78,9,41,0.32)] -translate-y-0.5"
                      : "border-terracotta/25 bg-khaddar/95 text-ink hover:border-phulkari hover:bg-white shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-[0.22em] ${
                        active ? "text-marigold" : "text-phulkari"
                      }`}
                    >
                      Rasam 0{idx + 1}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: ritual.accentColor }}
                    />
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold">
                    {ritual.punjabiName}
                  </h3>
                  <p
                    className={`mt-0.5 text-xs ${
                      active ? "text-khaddar/85" : "text-ink/70"
                    }`}
                  >
                    {ritual.englishTag}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border-4 border-phulkari bg-khaddar shadow-[0_26px_70px_rgba(78,9,41,0.24)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/punjabi-mehndi-kalire.webp"
                  alt="Golden Punjabi kalire, red chooda bangles, and parandas on magenta silk"
                  fill
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 45%, rgba(78,9,41,0.88) 100%)",
                  }}
                />
                <div className="absolute bottom-4 left-5 right-5 text-khaddar">
                  <span className="inline-block rounded-full bg-marigold px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
                    {activeRitual.when}
                  </span>
                  <h3 className="mt-1.5 font-festive text-3xl text-khaddar">
                    {activeRitual.punjabiName}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                  {activeRitual.meaning}
                </p>
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-lassi px-4 py-3 text-xs sm:text-sm font-semibold text-phulkari-deep">
                  <Sparkles className="h-4 w-4 shrink-0 text-chooda" />
                  <span>{activeRitual.highlight}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
