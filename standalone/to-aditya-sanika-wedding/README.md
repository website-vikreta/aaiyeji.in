# Signature Royal · Aditya & Sanika

A complete, mobile-first wedding invitation experience for **Aditya Deshmukh** and **Sanika Kulkarni**, built for the Aayeji Weddings **Signature Collection**. The visual language is royal sapphire and gold, with layered typography, glass surfaces, hand-drawn ornament, and a slow, cinematic reveal.

The demo is intentionally self-contained: the invitation, RSVP ledger, guest-link atelier, and collection page are all in this Next.js app.

## Demo at a glance

| Item | Detail |
| --- | --- |
| Couple | Aditya Deshmukh & Sanika Kulkarni |
| Wedding | Saturday, 19 December 2026, 7:30 PM IST |
| Venue | The Leela Palace, Udaipur |
| RSVP deadline | 12 December 2026 |
| Admin passcode | `royal2026` |
| Guest personalisation | `/?guest=The%20Mehta%20Family` |

The `guest`, `family`, and `to` query parameters all personalise the greeting. Guests are capped at 60 characters and the RSVP is prefilled with the same name.

## What is included

- Hold-to-open wax seal with progress ring, flap opening, card rise, petal burst, and music start.
- Palace hero, pinned Shiva–Shakti union, couple and family arches, save-the-date medallion, four event cards, child's note, venue/travel/contact section, RSVP, and lantern finale.
- Procedural tanpura-style invitation music generated with the Web Audio API. No audio file is downloaded and the toggle respects the guest's choice.
- Calendar download for all events, or only the celebrations selected in an RSVP.
- Guest RSVP with attendance, party size, event choices, meal preference, and a note.
- Admin response ledger with totals, attendance/event/meal filters, search, sorting, notes, delete confirmation, and CSV export.
- Family-link generator with **up to 300 family links**, copy, and a downloadable link sheet.
- Signature Collection page at `/studio` with the complete **Everything in Signature** package copy and WhatsApp/email enquiry links.
- Personalised SEO metadata, private-page `noindex`, reduced-motion support, and keyboard opening for the seal.

## Quick start

Requires **Node.js 20.9 or newer**.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

For a production check:

```bash
npm run typecheck
npm run build
npm run start
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | The personalised invitation |
| `/admin` | Private RSVP response atelier |
| `/studio` | Signature Collection presentation page |
| `/api/rsvp` | Authenticated read/create/update/delete RSVP API |
| `/api/rsvp/export` | Authenticated CSV export |

## Configuration

Copy `.env.example` to `.env.local` and edit as needed.

```dotenv
# Passcode for /admin and the RSVP API.
RSVP_ADMIN_KEY=royal2026

# Optional. Used when generating family links.
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

- `RSVP_ADMIN_KEY` defaults to `royal2026` for the demo. Use a long random value for any real deployment. The admin gate and the demo-passcode hint are intentionally visible in this showcase; remove or update the hint in `components/AdminDashboard.tsx` before handing the site to a client.
- `NEXT_PUBLIC_SITE_URL` should be the public HTTPS origin, without a trailing slash. When it is not set, the link generator uses the origin of the current admin page.
- The RSVP API expects the passcode in the `x-admin-key` header. It is never placed in a URL.
- The admin passcode is held in memory only, so refreshing `/admin` locks the ledger again.

## RSVP storage and deployment

RSVPs are stored in `data/rsvps.json`, which is created automatically at runtime. The file is intentionally ignored by Git. Writes are queued and use a temporary file plus rename so a normal local run will not leave a half-written ledger.

This is a demo-grade persistence layer, **not a production database**. It assumes:

- a long-running Node.js server,
- a writable project directory,
- a single app instance,
- and a persistent disk.

It is not suitable for read-only or ephemeral hosting (including typical serverless functions) without replacing it with a database such as Postgres, Turso, or Redis. On a real deployment, also add backups, retention rules, rate limiting, and a proper authentication system rather than a shared passcode.

The API reads the file per request, so a local demo starts with an empty `data/rsvps.json` and the admin page will show its empty state until the first reply arrives.

## Project map

```text
app/
  page.tsx                 invitation route + guest-name personalisation
  layout.tsx               brand metadata, fonts, global CSS
  admin/                   private response atelier
  studio/                  Signature Collection page
  api/rsvp/                RSVP JSON API and CSV export
components/
  Intro.tsx                sealed envelope and hold-to-open flow
  Invitation.tsx           page state, scroll progress, floating RSVP
  Hero.tsx                 palace hero
  Union.tsx                pinned Shiva–Shakti narrative
  Couple.tsx               family arches and monogram
  SaveTheDate.tsx          date medallion and calendar actions
  Events.tsx               celebration cards
  Venue.tsx                venue, travel, child note, contacts
  Rsvp.tsx                 form, validation, success state
  Finale.tsx               lantern wish and footer
  AdminDashboard.tsx       gate, stats, ledger, links, export
lib/
  wedding.ts               couple, events, venue, copy, helpers
  calendar.ts              .ics generation
  rsvp-store.ts            JSON persistence and CSV formatting
  useInvitationMusic.ts    procedural Web Audio soundscape
public/assets/             local wedding artwork and assets
```

## Copy and design notes

The Signature Collection page includes the package copy exactly as scoped:

- up to 300 family links
- AI-assisted couple illustration
- RSVP dashboard and export
- custom-domain option (domain cost additional)
- 72-hour delivery · 3 revisions

All demo names, contact details, and dates live in `lib/wedding.ts`. The couple portrait is a local SVG illustration; it is a demo visual, not a photograph of real people.

## QA checklist

The complete journey has been exercised with Playwright/Chrome at mobile, tablet, and desktop widths:

- guest personalisation and invalid-name handling,
- hold and keyboard opening,
- music state, reduced motion, and scroll unlock,
- calendar export for all events and selected events,
- RSVP create, update, validation, success, and regret flows,
- admin unlock, filters, search, sort, notes, CSV export, family links, 300-link cap, and delete confirmation,
- copy/download actions,
- mobile overflow checks,
- and the studio page copy and enquiry links.

No analytics, cookies, or third-party trackers are used.
