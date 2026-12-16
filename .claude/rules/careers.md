---
paths:
  - "lib/careers.ts"
  - "components/site/careers/**"
  - "app/(site)/careers/**"
  - "app/api/careers/**"
---

# Careers: Claude Code notes

The generalized rule is in `.ai/standards/careers.md`: read it before adding, editing or removing a role. This file only adds Claude Code guardrails.

- **Never invent compensation or role terms.** If the user has not given `stipend`, `duration`, `location`, `openings` or `type`, ask before guessing. Set `stipendInr` only when `stipend` is a fixed monthly INR amount.
- **Keep descriptions short and bullet-led:**
  - `summary`: 1–2 plain sentences (~110–160 chars), no hype words, no em dashes.
  - `responsibilities` and `requirements`: 4–6 single-line bullets each, 5–12 words, plain action verbs, no trailing full stops.
  - `skills`: 4–6 short tags (1–3 words each).
- **One place only:** Add or edit roles exclusively in `lib/careers.ts`. Do not edit `career-list.tsx`, `career-apply-form.tsx`, `app/api/careers/route.ts` or `sitemap.ts` for a single role.
- **Email & resume safety:** Never send raw PDFs as EmailJS attachments on the free plan (50 KB limit) and never drop `Email` + `Resume` from `notes` in `app/api/careers/route.ts`, since the shared EmailJS enquiry template renders `notes`.
- **OG image rule:** Keep the `₹` symbol out of `careers/**/opengraph-image.tsx` (the `ogCard` font subset does not include `₹`).
- **Hiring posters:** Follow `.ai/standards/hiring-posters.md` and `.claude/rules/hiring-posters.md` — reuse `.ai/standards/hiring-poster-template.jpg` format for every role, changing only role details.
- **Branch rule:** Follow `AGENTS.md` — never commit directly to `main` or `releases/**`; open PRs against the active `releases/YYYY-MM`.
