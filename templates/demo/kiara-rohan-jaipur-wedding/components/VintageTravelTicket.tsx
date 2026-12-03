'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, MapPin, Ticket } from 'lucide-react';
import { EXPEDITION_DATA } from '../data/weddingData';
import { downloadJaipurIcs } from '../utils/calendar';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTime(iso: string): TimeLeft {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export default function VintageTravelTicket() {
  const [time, setTime] = useState<TimeLeft | null>(null);
  const { ticket, couple } = EXPEDITION_DATA;

  useEffect(() => {
    setTime(getTime(couple.targetDateIso));
    const timer = setInterval(() => setTime(getTime(couple.targetDateIso)), 1000);
    return () => clearInterval(timer);
  }, [couple.targetDateIso]);

  return (
    <section id="travel-ticket" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#F4D9DC]/55">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85 }}
        className="max-w-4xl mx-auto"
      >
        {/* Vintage Railway & Royal Expedition Ticket */}
        <div className="bg-[#FFF5ED] border-2 border-[#C5A36A] ticket-perforated p-6 sm:p-10 shadow-[0_24px_60px_-18px_rgba(53,75,58,0.22)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Main Ticket Body */}
            <div className="lg:col-span-8 space-y-5 lg:border-r lg:border-dashed lg:border-[#C5A36A] lg:pr-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-sans text-[10px] tracking-[0.26em] uppercase text-[#A76B78]">
                  <Ticket className="w-4 h-4" />
                  ROYAL EXPEDITION PASS · {ticket.ticketNo}
                </span>
                <span className="px-2.5 py-0.5 border border-[#71866A] font-sans text-[9px] tracking-[0.2em] uppercase text-[#71866A]">
                  FIRST CLASS
                </span>
              </div>

              <div className="flex items-center justify-between bg-[#B8C9A8]/30 px-4 py-3 border border-[#71866A]/35">
                <div>
                  <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#71866A]">FROM</p>
                  <p className="font-heading text-xl text-[#354B3A]">{ticket.origin}</p>
                </div>
                <span className="font-hand text-2xl text-[#A76B78]">——— ✈ ———</span>
                <div className="text-right">
                  <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#71866A]">TO</p>
                  <p className="font-heading text-xl text-[#354B3A]">{ticket.destination}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs text-[#354B3A]">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#71866A]">DEPARTURE / DATE</p>
                  <p className="mt-0.5 font-medium">{ticket.date} · {ticket.time}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#71866A]">PLATFORM / VENUE</p>
                  <p className="mt-0.5 font-medium">{ticket.venue}</p>
                  <p className="text-[#71866A]">{ticket.address}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={ticket.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#354B3A] text-[#FFF5ED] hover:bg-[#A76B78] font-sans text-[11px] tracking-[0.2em] uppercase transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Google Maps
                </a>
                <button
                  type="button"
                  onClick={() =>
                    downloadJaipurIcs({
                      title: 'Kiara Malhotra & Rohan Kapoor — Wedding Ceremony',
                      description: 'A Postcard From Jaipur — The Royal Love Expedition.',
                      location: `${ticket.venue}, ${ticket.address}`,
                      isoStart: ticket.isoStart,
                      isoEnd: ticket.isoEnd,
                      filename: 'kiara-rohan-jaipur-ticket',
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C5A36A] text-[#354B3A] hover:bg-[#F4D9DC]/60 font-sans text-[11px] tracking-[0.2em] uppercase transition-colors"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  Add to Calendar
                </button>
              </div>
            </div>

            {/* Right Stub: Live Departure Countdown */}
            <div className="lg:col-span-4 text-center space-y-4">
              <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#A76B78]">
                TIME TO DEPARTURE
              </p>
              {time?.isPast ? (
                <p className="font-hand text-2xl text-[#354B3A]">Celebrations are live!</p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { l: 'DAYS', v: time ? String(time.days).padStart(2, '0') : '--' },
                    { l: 'HRS', v: time ? String(time.hours).padStart(2, '0') : '--' },
                    { l: 'MIN', v: time ? String(time.minutes).padStart(2, '0') : '--' },
                    { l: 'SEC', v: time ? String(time.seconds).padStart(2, '0') : '--' },
                  ].map((u) => (
                    <div key={u.l} className="bg-[#F4D9DC]/55 border border-[#C5A36A]/45 py-3">
                      <div className="font-heading text-3xl text-[#354B3A]">{u.v}</div>
                      <div className="font-sans text-[9px] tracking-[0.22em] text-[#71866A]">{u.l}</div>
                    </div>
                  ))}
                </div>
              )}
              <p className="font-hand text-xl text-[#71866A]">Luggage Tag: K&amp;R 2027</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
