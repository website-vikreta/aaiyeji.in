'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '@/../content/site';

export default function WhatsAppRsvp() {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('2');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const count = Number(guests);
    if (attending === 'yes' && (!count || count < 1 || count > 15)) {
      setError('Please enter a valid number of guests (1–15).');
      return;
    }
    setError('');

    const statusText = attending === 'yes' ? 'Yes, joyfully attending' : 'Regretfully unable to attend';
    const text = encodeURIComponent(
      `नमस्ते! RSVP for ${SITE_CONTENT.couple.namesCombined} (${SITE_CONTENT.couple.weddingDate}):\n` +
        `Name: ${name.trim()}\n` +
        `Attending: ${statusText}\n` +
        (attending === 'yes' ? `Guests: ${guests}\n` : '') +
        (message.trim() ? `Message: ${message.trim()}` : '')
    );

    window.open(
      `https://wa.me/${SITE_CONTENT.rsvp.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="relative py-16 px-5 bg-transparent">
      <div className="border border-[#C9D1E6]/40 bg-[#1B2A6B]/45 backdrop-blur-md p-6">
        <div className="text-center mb-6">
          <p className="font-hi text-base text-[#E3C98B]">{SITE_CONTENT.copy.rsvpHeadingHindi}</p>
          <h2 className="mt-1 font-en text-[clamp(1.9rem,7.5vw,2.5rem)] text-[#F4F1E8] font-semibold">
            {SITE_CONTENT.copy.rsvpHeading}
          </h2>
          <p className="mt-1.5 text-sm text-[#C9D1E6]">
            {SITE_CONTENT.copy.rsvpSubheading}
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="rsvp-name" className="block text-sm text-[#E3C98B] mb-1">
                Your Name *
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Kabir & Naina Verma"
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#0B1437]/85 border border-[#C9D1E6]/40 text-[#F4F1E8] text-base placeholder:text-[#C9D1E6]/45 focus:outline-none focus:border-[#E3C98B]"
              />
            </div>

            <div>
              <span className="block text-sm text-[#E3C98B] mb-1.5">Attending? *</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  className={`min-h-[44px] px-3 py-2 border text-sm font-medium transition-colors ${
                    attending === 'yes'
                      ? 'bg-[#E3C98B] text-[#0B1437] border-[#E3C98B]'
                      : 'bg-[#0B1437]/75 text-[#C9D1E6] border-[#C9D1E6]/35'
                  }`}
                >
                  Yes · हाँ
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  className={`min-h-[44px] px-3 py-2 border text-sm font-medium transition-colors ${
                    attending === 'no'
                      ? 'bg-[#C9D1E6] text-[#0B1437] border-[#C9D1E6]'
                      : 'bg-[#0B1437]/75 text-[#C9D1E6] border-[#C9D1E6]/35'
                  }`}
                >
                  No · नहीं
                </button>
              </div>
            </div>

            {attending === 'yes' && (
              <div>
                <label htmlFor="rsvp-guests" className="block text-sm text-[#E3C98B] mb-1">
                  Number of Guests *
                </label>
                <input
                  id="rsvp-guests"
                  type="number"
                  min={1}
                  max={15}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#0B1437]/85 border border-[#C9D1E6]/40 text-[#F4F1E8] text-base focus:outline-none focus:border-[#E3C98B]"
                />
              </div>
            )}

            <div>
              <label htmlFor="rsvp-msg" className="block text-sm text-[#E3C98B] mb-1">
                Blessings / Message
              </label>
              <textarea
                id="rsvp-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your wishes for Aarohi & Vihaan..."
                className="w-full px-3.5 py-2.5 bg-[#0B1437]/85 border border-[#C9D1E6]/40 text-[#F4F1E8] text-base placeholder:text-[#C9D1E6]/45 focus:outline-none focus:border-[#E3C98B] resize-none"
              />
            </div>

            {error && (
              <p className="text-sm text-[#E3C98B]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="min-h-[48px] w-full bg-[#E3C98B] text-[#0B1437] hover:bg-[#F4F1E8] font-semibold text-base tracking-wide transition-colors"
            >
              Confirm on WhatsApp
            </button>
          </form>
        ) : (
          <div className="py-6 text-center space-y-3">
            <Sparkles className="w-10 h-10 text-[#E3C98B] mx-auto" />
            <h3 className="font-en text-2xl text-[#F4F1E8]">
              धन्यवाद! Thank You, {name}
            </h3>
            <p className="text-base text-[#C9D1E6]">
              Your RSVP message has been prepared for WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="min-h-[44px] px-4 text-sm text-[#E3C98B] underline underline-offset-4"
            >
              Send another response
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
