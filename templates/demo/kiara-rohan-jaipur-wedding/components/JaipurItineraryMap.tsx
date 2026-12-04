'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin } from 'lucide-react';
import { EXPEDITION_DATA } from '../data/weddingData';
import { downloadJaipurIcs } from '../utils/calendar';

export default function JaipurItineraryMap() {
  const stops = EXPEDITION_DATA.itinerary;
  const [activeStop, setActiveStop] = useState(stops[0].id);

  const jumpToStop = (id: string) => {
    setActiveStop(id);
    document.getElementById(`stop-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="jaipur-itinerary" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#B8C9A8]/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-[#71866A]">
            The Royal Jaipur Itinerary
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#354B3A]">
            Five Destinations Across the City
          </h2>
        </div>

        {/* Interactive Illustrated Jaipur Route Map */}
        <div className="bg-[#FFF5ED] border border-[#C5A36A]/60 p-4 sm:p-8 mb-16 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#A76B78]">
              EXPEDITION ROUTE MAP · CLICK A STOP TO JUMP
            </span>
            <span className="font-hand text-xl text-[#71866A]">
              19 – 22 February 2027
            </span>
          </div>

          <div className="relative w-full aspect-[16/7] min-h-[210px] bg-[#F4D9DC]/30 border border-[#B8C9A8]/50 overflow-hidden">
            <svg viewBox="0 0 100 60" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
              {/* Animated Route Path */}
              <motion.path
                d="M 16 38 Q 26 14, 36 19 T 56 41 T 74 21 T 89 36"
                fill="none"
                stroke="#A76B78"
                strokeWidth="0.6"
                strokeDasharray="1.8 1.4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: 'easeInOut' }}
              />
            </svg>

            {/* Interactive Map Pins */}
            {stops.map((stop) => {
              const isSelected = activeStop === stop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => jumpToStop(stop.id)}
                  style={{ left: `${stop.mapX}%`, top: `${stop.mapY}%` }}
                  className="-translate-x-1/2 -translate-y-1/2 absolute group flex flex-col items-center"
                >
                  <span
                    className={`w-4 h-4 rounded-full border-2 border-[#FFF5ED] shadow transition-transform ${
                      isSelected ? 'bg-[#A76B78] scale-125' : 'bg-[#354B3A] group-hover:scale-110'
                    }`}
                  />
                  <span className="mt-1 px-2 py-0.5 bg-[#FFF5ED]/95 border border-[#C5A36A]/50 font-sans text-[9px] tracking-[0.14em] uppercase text-[#354B3A] whitespace-nowrap shadow-sm">
                    {stop.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Distinct Destination Layouts (Never Identical Cards) */}
        <div className="space-y-14">
          {/* STOP 1: MEHENDI — Lush Botanical Green Split */}
          <motion.article
            id={`stop-${stops[0].id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 bg-[#B8C9A8]/55 border border-[#71866A]/40"
          >
            <div className="lg:col-span-6 p-7 sm:p-11 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#354B3A] text-[#FFF5ED] font-sans text-[10px] tracking-[0.22em] uppercase">
                  {stops[0].stopNo} · {stops[0].date}
                </span>
                <h3 className="mt-4 font-heading text-4xl sm:text-5xl text-[#354B3A]">
                  {stops[0].name}
                </h3>
                <p className="font-hand text-2xl text-[#71866A] mt-1">{stops[0].subtitle}</p>
                <p className="mt-4 font-sans text-sm text-[#354B3A]/85 leading-relaxed">
                  {stops[0].description}
                </p>
                <div className="mt-5 space-y-1 font-sans text-xs text-[#354B3A]">
                  <p className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> {stops[0].time}</p>
                  <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> {stops[0].venue}, {stops[0].address}</p>
                  <p className="uppercase tracking-[0.14em] pt-1 text-[#71866A]">Dress: {stops[0].dressCode}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() =>
                    downloadJaipurIcs({
                      title: `Kiara & Rohan — ${stops[0].name}`,
                      description: stops[0].description,
                      location: `${stops[0].venue}, ${stops[0].address}`,
                      isoStart: stops[0].isoStart,
                      isoEnd: stops[0].isoEnd,
                      filename: `kiara-rohan-${stops[0].id}`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#354B3A] text-[#FFF5ED] font-sans text-[10px] tracking-[0.18em] uppercase"
                >
                  <CalendarPlus className="w-3.5 h-3.5" /> Calendar
                </button>
                <a href={stops[0].mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#354B3A] text-[#354B3A] font-sans text-[10px] tracking-[0.18em] uppercase">
                  <MapPin className="w-3.5 h-3.5" /> Map
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[280px]">
              <img src={stops[0].image} alt={stops[0].name} loading="lazy" className="w-full h-full object-cover" />
            </div>
          </motion.article>

          {/* STOP 2: HALDI — Warm Ivory Sunlit Editorial Strip */}
          <motion.article
            id={`stop-${stops[1].id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="bg-[#FFF5ED] border-y-2 border-[#C5A36A]/55 py-8 px-6 sm:px-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-4 torn-paper overflow-hidden aspect-square">
              <img src={stops[1].image} alt={stops[1].name} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="md:col-span-8 space-y-3">
              <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#C5A36A]">
                {stops[1].stopNo} · {stops[1].date} · {stops[1].time}
              </p>
              <h3 className="font-heading text-4xl text-[#354B3A]">{stops[1].name} — {stops[1].subtitle}</h3>
              <p className="font-sans text-sm text-[#354B3A]/85 max-w-xl">{stops[1].description}</p>
              <p className="font-sans text-xs text-[#71866A]">{stops[1].venue} · {stops[1].address} · Dress: {stops[1].dressCode}</p>
              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() =>
                    downloadJaipurIcs({
                      title: `Kiara & Rohan — ${stops[1].name}`,
                      description: stops[1].description,
                      location: `${stops[1].venue}, ${stops[1].address}`,
                      isoStart: stops[1].isoStart,
                      isoEnd: stops[1].isoEnd,
                      filename: `kiara-rohan-${stops[1].id}`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#C5A36A] text-[#354B3A] font-sans text-[10px] tracking-[0.18em] uppercase"
                >
                  <CalendarPlus className="w-3.5 h-3.5" /> Add to Calendar
                </button>
                <a href={stops[1].mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#71866A]/45 text-[#71866A] font-sans text-[10px] tracking-[0.18em] uppercase">
                  <MapPin className="w-3.5 h-3.5" /> Directions
                </a>
              </div>
            </div>
          </motion.article>

          {/* STOP 3: SANGEET — Deep Forest Cinema Poster */}
          <motion.article
            id={`stop-${stops[2].id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="bg-[#354B3A] text-[#FFF5ED] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-3">
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#F4D9DC]">
                {stops[2].stopNo} · EVENING SHOWTIME · {stops[2].date}
              </p>
              <h3 className="font-heading text-4xl sm:text-5xl text-[#F4D9DC]">{stops[2].name}</h3>
              <p className="font-hand text-2xl text-[#B8C9A8]">{stops[2].subtitle}</p>
              <p className="font-sans text-sm text-[#FFF5ED]/85 leading-relaxed max-w-lg">{stops[2].description}</p>
              <p className="font-sans text-xs text-[#B8C9A8]">{stops[2].time} · {stops[2].venue}, {stops[2].address}</p>
              <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#C5A36A]">Dress: {stops[2].dressCode}</p>
              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() =>
                    downloadJaipurIcs({
                      title: `Kiara & Rohan — ${stops[2].name}`,
                      description: stops[2].description,
                      location: `${stops[2].venue}, ${stops[2].address}`,
                      isoStart: stops[2].isoStart,
                      isoEnd: stops[2].isoEnd,
                      filename: `kiara-rohan-${stops[2].id}`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F4D9DC] text-[#354B3A] font-sans text-[10px] tracking-[0.18em] uppercase font-medium"
                >
                  <CalendarPlus className="w-3.5 h-3.5" /> Calendar
                </button>
                <a href={stops[2].mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#B8C9A8]/60 text-[#FFF5ED] font-sans text-[10px] tracking-[0.18em] uppercase">
                  <MapPin className="w-3.5 h-3.5" /> Map
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 aspect-[4/3] overflow-hidden border border-[#C5A36A]/50">
              <img src={stops[2].image} alt={stops[2].name} loading="lazy" className="w-full h-full object-cover" />
            </div>
          </motion.article>

          {/* STOP 4: WEDDING — Full-Width Grand Palace Architectural Band */}
          <motion.article
            id={`stop-${stops[3].id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative min-h-[380px] flex items-center justify-center p-6 sm:p-12 overflow-hidden"
          >
            <img src={stops[3].image} alt={stops[3].name} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#354B3A]/55" />
            <div className="relative z-10 max-w-xl w-full bg-[#FFF5ED]/95 p-7 sm:p-10 text-center border border-[#C5A36A]">
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#A76B78]">
                {stops[3].stopNo} · THE MAIN EXPEDITION · {stops[3].date}
              </p>
              <h3 className="mt-2 font-heading text-4xl sm:text-5xl text-[#354B3A]">{stops[3].name}</h3>
              <p className="font-hand text-2xl text-[#71866A] mt-1">{stops[3].subtitle}</p>
              <p className="mt-3 font-sans text-sm text-[#354B3A]/85">{stops[3].description}</p>
              <p className="mt-3 font-sans text-xs text-[#A76B78] font-medium">
                {stops[3].time} · {stops[3].venue} · {stops[3].address}
              </p>
              <p className="mt-1 font-sans text-[10px] tracking-[0.18em] uppercase text-[#71866A]">
                Dress Code: {stops[3].dressCode}
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    downloadJaipurIcs({
                      title: `Kiara & Rohan — ${stops[3].name}`,
                      description: stops[3].description,
                      location: `${stops[3].venue}, ${stops[3].address}`,
                      isoStart: stops[3].isoStart,
                      isoEnd: stops[3].isoEnd,
                      filename: `kiara-rohan-${stops[3].id}`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#354B3A] text-[#FFF5ED] font-sans text-[10px] tracking-[0.18em] uppercase"
                >
                  <CalendarPlus className="w-3.5 h-3.5" /> Add to Calendar
                </button>
                <a href={stops[3].mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#354B3A] text-[#354B3A] font-sans text-[10px] tracking-[0.18em] uppercase">
                  <MapPin className="w-3.5 h-3.5" /> Map
                </a>
              </div>
            </div>
          </motion.article>

          {/* STOP 5: RECEPTION — Vintage Perforated Banquet Ticket */}
          <motion.article
            id={`stop-${stops[4].id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="bg-[#F4D9DC] border border-[#A76B78]/40 ticket-perforated p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-8 space-y-2">
              <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#A76B78]">
                {stops[4].stopNo} · ADMIT ONE · {stops[4].date}
              </p>
              <h3 className="font-heading text-3xl sm:text-4xl text-[#354B3A]">{stops[4].name} — {stops[4].subtitle}</h3>
              <p className="font-sans text-sm text-[#354B3A]/85">{stops[4].description}</p>
              <p className="font-sans text-xs text-[#71866A]">{stops[4].time} · {stops[4].venue}, {stops[4].address}</p>
              <p className="font-sans text-[10px] tracking-[0.16em] uppercase text-[#A76B78]">Dress: {stops[4].dressCode}</p>
            </div>
            <div className="md:col-span-4 md:border-l md:border-dashed md:border-[#A76B78]/50 md:pl-6 flex flex-col gap-2.5">
              <div className="aspect-[16/10] overflow-hidden mb-1">
                <img src={stops[4].image} alt={stops[4].name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <button
                type="button"
                onClick={() =>
                  downloadJaipurIcs({
                    title: `Kiara & Rohan — ${stops[4].name}`,
                    description: stops[4].description,
                    location: `${stops[4].venue}, ${stops[4].address}`,
                    isoStart: stops[4].isoStart,
                    isoEnd: stops[4].isoEnd,
                    filename: `kiara-rohan-${stops[4].id}`,
                  })
                }
                className="w-full py-2 bg-[#A76B78] text-[#FFF5ED] font-sans text-[10px] tracking-[0.2em] uppercase"
              >
                Save Banquet Ticket
              </button>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
