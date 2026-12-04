'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, Check } from 'lucide-react';
import { EXPEDITION_DATA } from '../data/weddingData';

export default function LastPostcardClosing() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const data = {
      title: 'A Postcard From Jaipur — Kiara Malhotra & Rohan Kapoor',
      text: 'Every journey has a destination. Ours is forever. 21 February 2027 in Jaipur.',
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        // Fallback
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore
    }
  };

  return (
    <footer
      id="last-postcard"
      className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden bg-[#B8C9A8]/40"
    >
      <div className="absolute inset-0">
        <img
          src="/invite/kiara-rohan-jaipur-wedding/images/jaipur-peacocks.jpg"
          alt="Jaipur palace garden closing illustration"
          loading="lazy"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[#FFF5ED]/65" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 max-w-2xl mx-auto text-center"
      >
        {/* Animated Postal Stamp */}
        <motion.div
          initial={{ rotate: -18, scale: 0.85 }}
          whileInView={{ rotate: -8, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="inline-block px-4 py-1.5 border-2 border-dashed border-[#A76B78] text-[#A76B78] font-sans text-[10px] tracking-[0.26em] uppercase mb-6"
        >
          {EXPEDITION_DATA.closing.stampText}
        </motion.div>

        <h2 className="font-heading italic text-3xl sm:text-5xl text-[#354B3A] leading-tight">
          “{EXPEDITION_DATA.closing.quote}”
        </h2>

        <p className="mt-6 font-heading text-2xl sm:text-3xl tracking-[0.14em] text-[#A76B78]">
          {EXPEDITION_DATA.closing.names}
        </p>
        <p className="mt-1 font-sans text-xs tracking-[0.28em] uppercase text-[#71866A]">
          {EXPEDITION_DATA.closing.date}
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#354B3A] text-[#FFF5ED] hover:bg-[#A76B78] font-sans text-xs tracking-[0.22em] uppercase transition-colors shadow-md"
          >
            {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            {copied ? 'Postcard Link Copied' : 'Share Invitation'}
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
