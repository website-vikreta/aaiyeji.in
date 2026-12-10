'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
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
      `வணக்கம்! RSVP for ${SITE_CONTENT.couple.namesCombined} (${SITE_CONTENT.couple.weddingDate}):\n` +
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
    <section id="rsvp" className="relative py-16 px-5 bg-[#5A0F1E]">
      <div className="border border-[#D4A537]/60 bg-[#3A0A14] p-6">
        <div className="text-center mb-6">
          <p className="font-ta text-sm text-[#D4A537]">{SITE_CONTENT.copy.rsvpHeadingTamil}</p>
          <h2 className="mt-1 font-en text-[clamp(1.9rem,7.5vw,2.5rem)] text-[#FFF8E7] font-semibold">
            {SITE_CONTENT.copy.rsvpHeading}
          </h2>
          <p className="mt-1.5 text-sm text-[#FFF8E7]/80">
            {SITE_CONTENT.copy.rsvpSubheading}
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="rsvp-name" className="block text-sm text-[#D4A537] mb-1">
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
                placeholder="e.g. Priya & Arvind Krishnan"
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#5A0F1E] border border-[#D4A537]/50 text-[#FFF8E7] text-base placeholder:text-[#FFF8E7]/40 focus:outline-none focus:border-[#D4A537]"
              />
            </div>

            <div>
              <span className="block text-sm text-[#D4A537] mb-1.5">Attending? *</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  className={`min-h-[44px] px-3 py-2 border text-sm font-medium transition-colors ${
                    attending === 'yes'
                      ? 'bg-[#2F6B3A] text-[#FFF8E7] border-[#D4A537]'
                      : 'bg-[#5A0F1E] text-[#FFF8E7]/80 border-[#D4A537]/40'
                  }`}
                >
                  Yes · வருகிறோம்
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  className={`min-h-[44px] px-3 py-2 border text-sm font-medium transition-colors ${
                    attending === 'no'
                      ? 'bg-[#D4A537] text-[#3A0A14] border-[#D4A537]'
                      : 'bg-[#5A0F1E] text-[#FFF8E7]/80 border-[#D4A537]/40'
                  }`}
                >
                  No · இயலவில்லை
                </button>
              </div>
            </div>

            {attending === 'yes' && (
              <div>
                <label htmlFor="rsvp-guests" className="block text-sm text-[#D4A537] mb-1">
                  Number of Guests *
                </label>
                <input
                  id="rsvp-guests"
                  type="number"
                  min={1}
                  max={15}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#5A0F1E] border border-[#D4A537]/50 text-[#FFF8E7] text-base focus:outline-none focus:border-[#D4A537]"
                />
              </div>
            )}

            <div>
              <label htmlFor="rsvp-msg" className="block text-sm text-[#D4A537] mb-1">
                Blessings / Message
              </label>
              <textarea
                id="rsvp-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your wishes for Ananya & Karthik..."
                className="w-full px-3.5 py-2.5 bg-[#5A0F1E] border border-[#D4A537]/50 text-[#FFF8E7] text-base placeholder:text-[#FFF8E7]/40 focus:outline-none focus:border-[#D4A537] resize-none"
              />
            </div>

            {error && (
              <p className="text-sm text-[#FFD466]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="min-h-[48px] w-full bg-[#D4A537] text-[#3A0A14] hover:bg-[#FFF8E7] font-semibold text-base tracking-wide transition-colors"
            >
              Confirm on WhatsApp
            </button>
          </form>
        ) : (
          <div className="py-6 text-center space-y-3 animate-[fadeIn_0.5s_ease]">
            <CheckCircle2 className="w-11 h-11 text-[#D4A537] mx-auto" />
            <h3 className="font-en text-2xl text-[#FFF8E7]">
              நன்றி! Thank You, {name}
            </h3>
            <p className="text-base text-[#FFF8E7]/85">
              Your RSVP message has been prepared for WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="min-h-[44px] px-4 text-sm text-[#D4A537] underline underline-offset-4"
            >
              Send another response
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
