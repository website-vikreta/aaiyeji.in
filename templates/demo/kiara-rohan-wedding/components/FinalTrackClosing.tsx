'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Disc3, Share2, Check } from 'lucide-react';
import { WEDDING_ALBUM_DATA } from '../data/weddingData';

export default function FinalTrackClosing() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'Our Love, On Repeat — Kiara Malhotra & Rohan Kapoor',
      text: 'Join us in Udaipur on 21 February 2027 to celebrate Kiara & Rohan.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard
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
      id="final-track"
      className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#D8E4D2]/55 border-t border-[#A9B99C]/40 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="max-w-xl mx-auto"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 mx-auto mb-6 text-[#783F52] flex items-center justify-center"
        >
          <Disc3 className="w-10 h-10" />
        </motion.div>

        <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#783F52]">
          Final Track · Side B
        </p>

        <h2 className="mt-3 font-heading italic text-3xl sm:text-5xl text-[#304D3C] leading-tight">
          “{WEDDING_ALBUM_DATA.closing.quote}”
        </h2>

        <p className="mt-6 font-serif text-2xl sm:text-3xl text-[#783F52]">
          {WEDDING_ALBUM_DATA.closing.signoff}
        </p>
        <p className="mt-1 font-sans text-xs tracking-[0.26em] uppercase text-[#304D3C]/75">
          {WEDDING_ALBUM_DATA.closing.date}
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#304D3C] text-[#F8F1E8] hover:bg-[#783F52] font-sans text-xs tracking-[0.22em] uppercase transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            {copied ? 'Invitation Link Copied' : 'Share Invitation'}
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
