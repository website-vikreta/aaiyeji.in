# Simran & Arjun — Punjabi Wedding Invitation Website

Mobile-first, hand-painted Punjabi wedding invitation built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis**.

## Quick Customization (`src/data/wedding.ts`)
Edit **`src/data/wedding.ts`** to customize:
- Couple names, families, hashtag, and Gurmukhi greetings
- Wedding date & countdown ISO target (`countdownTargetIso`)
- Events list (titles, dates, times, venues, dress code color chips, calendar `.ics` data)
- Venue details, travel notes, and Google Maps link
- Our Story timeline milestones
- FAQ accordion items

## Personalized Guest Greeting
Share a link with `?guest=Mehra%20Family` to show **"Dear Mehra Family"** in the hero and prefill the RSVP form.

## Asset Pipeline
Source assets live in `punjabi-wedding-assets-webp/`. Run:
```bash
npm run assets
```
This runs `scripts/process-assets.py` to export optimized `.webp` assets into `public/assets/`, preserve real alpha transparency, and slice `10-punjabi-icons.webp` and `11-petals-sheet.webp` into individual sprites (`public/assets/icons/`, `public/assets/petals/`, `public/assets/sprites.json`).

## RSVP Backend TODO
Currently `src/components/RsvpForm.tsx` validates inputs and displays a client-side confirmation state. Wire a Supabase table, Google Sheets webhook, or API endpoint in `handleSubmit` for persistent production RSVP storage.
