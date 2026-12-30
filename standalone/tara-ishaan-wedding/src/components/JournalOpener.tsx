"use client";

import { ArrowDown } from "lucide-react";
import { journalData } from "@/data/wedding";
import { EditorialReveal, PaperCutReveal } from "./EditorialReveal";

export function JournalOpener() {
  return (
    <section
      id="opener"
      className="relative overflow-hidden border-b-2 border-ink/15 bg-cream pb-20 pt-24 sm:pb-28 sm:pt-28"
    >
      {/* Subtle vertical colour-swatch spine accent using real handmade paper textures */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-4 flex-col lg:flex"
      >
        <img src={journalData.assets.papers.terracotta} alt="" className="h-1/4 w-full object-cover" />
        <img src={journalData.assets.papers.butter} alt="" className="h-1/4 w-full object-cover" />
        <img src={journalData.assets.papers.rose} alt="" className="h-1/4 w-full object-cover" />
        <img src={journalData.assets.papers.petal} alt="" className="h-1/4 w-full object-cover" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pl-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetrical Editorial Text Column */}
          <div className="relative lg:col-span-5">
            <img
              src={journalData.assets.cutouts.bell}
              alt=""
              aria-hidden="true"
              className="cutout-shadow pointer-events-none absolute -right-2 -top-10 hidden w-12 origin-top animate-swing-bell sm:block lg:w-14"
            />

            <p className="inline-block rounded-full border border-cobalt/35 bg-cobalt/8 px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cobalt">
              Editor’s Note · p. 02
            </p>

            <EditorialReveal>
              <h2 className="mt-5 font-serif text-5xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-6xl xl:text-7xl">
                {journalData.couple.bride} <span className="font-light italic text-terracotta">&amp;</span>
                <br />
                {journalData.couple.groom}
              </h2>
            </EditorialReveal>

            <p className="mt-3 font-script text-2xl text-forest sm:text-3xl">
              are getting married in the hills!
            </p>

            <div className="my-6 h-[2px] w-20 bg-terracotta" />

            <p className="max-w-md font-sans text-sm leading-[1.8] text-ink-muted sm:text-[15px]">
              Together with their families, <strong>{journalData.couple.brideFull}</strong> and{" "}
              <strong>{journalData.couple.groomFull}</strong> invite you to a winter weekend at{" "}
              <strong>{journalData.details.venueName}</strong>, Udaipur — printed here as a keepsake
              of every colour, meal, and song ahead.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-ink/15 py-4 text-xs">
              <div>
                <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta">
                  Dates
                </span>
                <span className="mt-1 block font-serif text-base font-medium text-ink">
                  {journalData.dates.range}
                </span>
              </div>
              <div>
                <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-cobalt">
                  Setting
                </span>
                <span className="mt-1 block font-serif text-base font-medium text-ink">
                  {journalData.details.venueName}
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#story"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-butter px-6 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-ink shadow-[4px_4px_0px_#231E1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-terracotta hover:text-cream"
              >
                <span>Read the Story</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <a
                href="#rsvp"
                className="mag-link font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-cobalt"
              >
                RSVP Postcard
              </a>
            </div>
          </div>

          {/* Right Layered Collage Frame */}
          <div className="relative lg:col-span-7">
            <div className="relative border-2 border-ink bg-cream p-3 shadow-[10px_10px_0px_#304FAD] sm:p-4">
              <PaperCutReveal
                src={journalData.assets.coupleScene}
                alt="Hand-painted miniature-style illustration of Tara and Ishaan standing beneath a palace archway"
                className="aspect-[16/10] w-full"
                imgClassName="object-left"
              />
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-script text-xl text-terracotta">
                  fig. 01 — beneath the arches
                </span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ink-soft">
                  {journalData.dates.city}
                </span>
              </div>
            </div>

            {/* Overlapping gouache sticker cutout */}
            <img
              src={journalData.assets.cutouts.lotusVase}
              alt=""
              aria-hidden="true"
              className="cutout-shadow pointer-events-none absolute -bottom-10 -right-4 hidden w-24 rotate-3 animate-bob-gentle sm:block md:-right-8 md:w-28"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
