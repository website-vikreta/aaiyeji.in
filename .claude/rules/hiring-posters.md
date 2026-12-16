# Hiring Posters: Claude Code notes

Read `.ai/standards/hiring-posters.md` before generating any hiring poster for Aaiyeji. Every role poster must keep the exact same serene `9:16` OG-minimal format (`#faf5ef` cream + half-page `#f4e4e1` light-burgundy arc, website fonts `Bricolage` + `Instrument`, and `public/brand-assets/aaiyeji-mark.png`) and only change role details.

- **Use website fonts & emblem directly (preferred):** render `1080×1920` (`9:16`) via Puppeteer/HTML loading `components/seo/fonts/Bricolage-{500,700}.ttf`, `components/seo/fonts/Instrument-{400,600}.ttf`, and `public/brand-assets/aaiyeji-mark.png` so typography and logo match [og-card.tsx](file:///Users/vishal/website-v/aaiyeji/components/seo/og-card.tsx) 1-for-1; if using an image model, attach both `.ai/standards/hiring-poster-template.jpg` and `public/brand-assets/aaiyeji-logo-512.png`.
- **Keep it strictly minimal:** NO mobile mockups, NO 5-point/numbered cards, NO background rockets/smoke/circuits, NO mobile phone number, and NO "Unpaid" label. Keep the middle studio + career paragraph tight (`3–4 lines max`).
- **Pull all details from code truth sources:** read role fields from `lib/careers.ts` and handles/email from `lib/site-config.ts` (`@aaiyeji.in` Instagram, `@aaiyeji` YouTube, `aaiyeji.in@gmail.com`). Never invent stipends or perks.
- **Inspect visually before replying:** read the generated PNG/JPG to verify spacing, arc placement, and spelling.
