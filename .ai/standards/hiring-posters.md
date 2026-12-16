# Hiring Posters

Every Aaiyeji hiring poster must use the **same `9:16` OG-minimal visual template** matching [components/seo/og-card.tsx](../../components/seo/og-card.tsx) (`#faf5ef` cream canvas, sweeping half-page `#f4e4e1` light-burgundy/blush arc, website fonts `Bricolage` + `Instrument`, and `public/brand-assets/aaiyeji-mark.png`) — changing **only** the role-specific copy and details.

Applies to every person and every AI tool (Puppeteer/Chrome, Nano Banana / `image-generator`, Codex, Claude Code, Gemini, Figma).

## Reference Files & Truth Sources

1. **Master visual template:** `.ai/standards/hiring-poster-template.jpg`
2. **Exact brand emblem & fonts (preferred programmatic render):**
   - `public/brand-assets/aaiyeji-mark.png`
   - `components/seo/fonts/Bricolage-500.ttf`, `Bricolage-700.ttf`
   - `components/seo/fonts/Instrument-400.ttf`, `Instrument-600.ttf`
3. **Role data source:** `lib/careers.ts` (`getCareerRole(slug)`)
4. **Contact & handle source:** `lib/site-config.ts` (`@aaiyeji.in` Instagram, `@aaiyeji` YouTube, `aaiyeji.in@gmail.com`)

Never invent stipends, perks, phone numbers, emails, or handles, and do not put mobile phone numbers or unpaid labels on hiring posters.

## Fixed Template Anatomy (Keep Identical Every Time)

- **Format & Canvas:** `1080 × 1920` (`9:16` vertical story/status), `padding: 185px 96px 150px 96px`, background `#faf5ef` (cream).
- **Sweeping Light-Burgundy Arc:** one oversized circular `#f4e4e1` blush arc (`1520×1520`, `left: 210px`, `top: 720px`) crossing behind the lower-right half of the page.
- **No clutter:** NO phone mockups, NO numbered icon boxes (`01–05`), NO rockets/smoke/circuits, NO watercolor corner stains.
- **Zone 1 — Top Header & Display Headline:**
  - Brand lockup: `aaiyeji-mark.png` (`68×68`, `border-radius: 16px`) + `AAIYEJI` (`Bricolage 700`, `40px`, `letter-spacing: 7px`, `#6e0f1a`).
  - Headline: `We are` / `hiring.` (`Bricolage 500`, `152px`, `line-height: 0.96`, `letter-spacing: -4.4px`, `#3b1518`).
  - Gold rule bar: `82×4px` rounded `#cfa05a` (`margin-top: 58px`).
  - `line1` (`Instrument 600`, `27px`, `letter-spacing: 2.8px`, `#6e0f1a`): `<ROLE_TITLE_UPPER> · <N> OPENING(S)`
  - `line2` (`Instrument 400`, `25px`, `letter-spacing: 2.2px`, `#775e60`): `<DURATION_UPPER> · <LOCATION_UPPER> · <ELIGIBILITY_UPPER>`
- **Zone 2 — Concise Middle Paragraph (`max-width: 800px`, `28px`, `line-height: 1.56`, `#3b1518`):**
  - Keep it **short (3–4 lines max)**: combine Aaiyeji's studio identity (*"We’re a small, hands-on studio building digital invitations that families keep."*) with one honest sentence on how this role helps the candidate's career (real shipped work, practical tools/skills, 1-on-1 mentorship).
- **Zone 3 — Bottom Apply & Links Footer (`border-top: 1.5px solid #e4d4c8`, `padding-top: 38px`):**
  - Kicker (`22px`, `Instrument 600`, uppercase, `#775e60`): `READY TO BUILD WITH US?`
  - Apply URL (`Bricolage 500`, `34px`, `#6e0f1a`): `aaiyeji.in/careers/<slug>`
  - Studio handles & email (`22px`, `#775e60` — no mobile number):
    `**Instagram** @aaiyeji.in  ·  **YouTube** @aaiyeji  ·  aaiyeji.in@gmail.com`

## What Changes Per Role (Swap Only These Slots)

| Slot | Source in `lib/careers.ts` | Example (`social-media-growth-intern`) |
|---|---|---|
| `line1` | `title` + `openings` | `SOCIAL MEDIA GROWTH INTERN · 2 OPENINGS` |
| `line2` | `duration` + `location` + `requirements` | `2 MONTHS · REMOTE / HYBRID · STUDENTS & FRESHERS` |
| Middle 3–4 line paragraph | Studio ethos + role career value from `summary`/`skills`/`responsibilities` | `We’re a small, hands-on studio building digital invitations that families keep. Join to ship real reels, master organic growth & AI tools, and build a portfolio with 1-on-1 mentorship.` |
| Footer URL | `slug` | `aaiyeji.in/careers/social-media-growth-intern` |

## Verification Checklist Before Sharing

- [ ] Rendered in exact `1080×1920` (`9:16`) using website `Bricolage` + `Instrument` fonts and `public/brand-assets/aaiyeji-mark.png`.
- [ ] Middle paragraph is concise (`3–4 lines`, never a tall wall of text), zero phone frames, zero bullet lists, zero mobile phone number, and zero "Unpaid" label.
- [ ] Single calm `#f4e4e1` arc crosses the lower/right half cleanly on `#faf5ef`.
- [ ] Role title, `openings`, `duration`, `location`, and `/careers/<slug>` match `lib/careers.ts` exactly.
- [ ] Bottom links match `lib/site-config.ts`: `@aaiyeji.in` (Instagram), `@aaiyeji` (YouTube), `aaiyeji.in@gmail.com`.
