# Careers (`/careers`)

How to add, update or close an open role at Aaiyeji. Applies to every person and every AI tool.

One entry in `lib/careers.ts` updates everything automatically: the `/careers` list and its filter chips, `/careers/<slug>`, its Open Graph share card, `JobPosting` JSON-LD, `sitemap.xml`, `/llms.txt` and `/api/careers` validation. Never duplicate role copy into components or API routes.

## Where things go

| What | Where |
|---|---|
| Open roles data | `lib/careers.ts`, one `CareerRole` object in `careers` |
| Role list & filters | `components/site/careers/career-list.tsx` |
| Apply form | `components/site/careers/career-apply-form.tsx` |
| Listing & detail pages | `app/(site)/careers/page.tsx`, `app/(site)/careers/[slug]/page.tsx` |
| Share cards | `app/(site)/careers/**/opengraph-image.tsx` |
| Hiring posters | `.ai/standards/hiring-posters.md` & `.ai/standards/hiring-poster-template.jpg` |

## Writing the role copy (keep it short and scannable)

- **`summary`:** 1 to 2 plain sentences (about 110–160 characters; the `/careers` card cuts after 3 lines). State what the person will actually work on and learn. Avoid hype words ("rockstar", "ninja", "passionate self-starter") and em dashes.
- **`skills`:** 4 to 6 short tags (1–3 words each, Title or sentence case, e.g. `"Instagram content"`, `"Trend research"`). The `/careers` card shows the first 4 tags plus a `+N` pill.
- **`responsibilities` ("What you will do"):** 4 to 6 short, single-line bullet points (about 6–12 words each). Start each bullet with a plain action verb (`Make...`, `Write...`, `Find...`, `Track...`). No multi-sentence paragraphs and no trailing periods.
- **`requirements` ("Who can apply"):** 4 to 5 honest, single-line bullet points (about 5–12 words each). State who is welcome and what tools or habits actually matter.

## Field rules

| Field | Rule | Example |
|---|---|---|
| `slug` | Lowercase kebab-case, matches role title. Never rename after sharing links. | `"social-media-growth-intern"` |
| `title` | Clear, searchable role title, 2–5 words, Title Case. | `"Social Media Growth Intern"` |
| `type` | `"Internship"`, `"Full-time"`, or `"Part-time"`. (`"Internship"` maps to `INTERN` in `JobPosting` schema.) | `"Internship"` |
| `duration` | Plain duration (e.g. `"3 months"`, `"Ongoing"`). | `"3 months"` |
| `location` | Honest work mode. | `"Remote / hybrid"` |
| `stipend` | Exact pay shown on cards and page. | `"₹1,500 / month"` |
| `stipendInr` | Numeric monthly INR for `JobPosting` JSON-LD (omit if unpaid/variable). | `1500` |
| `datePosted` | ISO date `YYYY-MM-DD` when the role went live. | `"2026-12-14"` |
| `openings` | Positive integer (`1`, `2`, ...). | `2` |
| `isNew` / `isUrgent` | Controls the `"New"` and `"Hiring urgently"` badges and filter chips. | `true` / `true` |

## New role checklist (summary for AI agents)

Adding one `CareerRole` to `careers` in `lib/careers.ts` is the whole job. It creates, with no other file touched:

- `/careers/<slug>`: the role page, its `JobPosting` JSON-LD, sitemap entry and `/llms.txt` line.
- `/careers/<slug>/opengraph-image`: the WhatsApp/LinkedIn share card (`components/seo/og-card.tsx`, same look as every Aaiyeji card).
  - Big headline = `title`. Keep it to about 28 characters so it fits on two lines.
  - Small line = `TYPE · DURATION · LOCATION`, uppercased from the role fields.
  - Never put `₹` in any card text: the card font has no `₹` sign.
- Link preview text = `"<title> (<location>) | Careers · Aaiyeji"` plus `summary`, type, duration and stipend.

Then: ask for any role term the user did not give (stipend, duration, location, openings, type), make the hiring poster (`.ai/standards/hiring-posters.md`), run the checks below, and open the card URL to look at it before the PR.

## Closing a role

Remove the closed role from `careers` in `lib/careers.ts`. Keep `careers` as `[]` if no roles are open — `/careers` and the empty state handle zero roles cleanly, and `app/api/careers/route.ts` rejects submissions for removed slugs.

## Exporting applicants (for shortlisting)

Applications arrive by email at the company inbox (via a dedicated EmailJS template configured with `EMAILJS_CAREERS_SERVICE_ID` and `EMAILJS_CAREERS_TEMPLATE_ID`), which most of the team cannot open. **EmailJS history is the source of truth:** every send keeps its full `template_params` (name, email, phone, notes and the resume link). Resume PDFs live in Netlify Blobs and open publicly at their `https://aaiyeji.in/api/careers/resume/<uuid>` link, so the export never needs Gmail.

1. **Get the JSON:** open `dashboard.emailjs.com/admin/history` → DevTools → **Network** → **Fetch/XHR** → tick **Disable cache** → reload. Open the `history/?user_id=…` request → **Response** → copy it into `~/Downloads/emailjs-history-1.json`. If `is_last_page` is `false`, open the next page in the dashboard and save each page to its own file. Copy the response only, never "Copy as cURL" (it carries the login cookie).
2. **Run:** `python3 scripts/export-applicants.py ~/Downloads/emailjs-history-*.json --exclude <team emails>`. Pass the team's own emails to `--exclude` and keep them out of the repo.
3. **Output** (in `~/Downloads/aaiyeji-applicants/`):
   - `applicants.csv`: one row per real applicant, newest first, with `Status` and `Owner` columns for splitting the shortlist. Import it with **Google Sheets → File → Import**.
   - `Aaiyeji-Applicants-Table.pdf`: a landscape table with a clickable **Open resume** link, phone → WhatsApp and email → mailto.
4. **Check by hand** before sharing: obvious typos in email or phone (put a fix in `Notes`), candidates who applied by email outside the form (add them by hand), and any test row the filter missed.

What the script drops automatically: invitation enquiries, resume links that are not on `aaiyeji.in` (localhost and deploy-preview tests), `@example.com` emails, names containing "test" or "claude", and repeat applications from the same email (it keeps the newest).

Rules for every export:

- **Share it as a table with resume links.** Don't merge resume PDFs into one big PDF; the team wants a table it can scan.
- **Keep it inside the team.** The file holds applicants' phone numbers and emails, so share only in the team group or a restricted Google Sheet. Never commit exports or EmailJS JSON to the repo.
- **Don't spend EmailJS sends on tests.** The free plan allows 200 sends a month, and the careers form shares that quota with invitation enquiries.

## Applications to a Google Sheet via Make.com (built, off until the env is set)

The step-by-step guide is [careers-make-google-sheet.pdf](careers-make-google-sheet.pdf) (same folder). The code is in place (`sendToSheet()` in `app/api/careers/route.ts`); it does nothing until `MAKE_CAREERS_WEBHOOK_URL` is set. Summary:

- Flow: careers form → `/api/careers` → Make.com custom webhook → Google Sheet row. Make provides the webhook URL; the website posts to it. Never call `/api/careers` from Make.
- Code: `app/api/careers/route.ts` reads `MAKE_CAREERS_WEBHOOK_URL` and `MAKE_CAREERS_API_KEY` and calls `sendToSheet()` after the EmailJS send succeeds. It never throws (5 s timeout) because the email stays the source of truth. Both variables are in `.env.example`, empty.
- Sheet columns: Submitted At, Role, Name, Email, Phone, Resume, Notes, Status (filled by the team).
- Never put the key in chat or git. Add the two variables on the hosting, redeploy, then submit one test application and check the email, the row and the resume link.
- Keep the Sheet private: anyone with a resume link can open the PDF.

## Before you push

1. `npm run typecheck`, `npm run lint` and `npm run build` pass.
2. `/careers` shows the card cleanly (tags, stipend, singular/plural openings, working filter chips and click loader).
3. `/careers/<slug>` renders the bullets, `<Breadcrumbs />`, `JobPosting` JSON-LD and `/careers/<slug>/opengraph-image` (without `₹` breaking the OG font).
4. Submit a test PDF in `npm run dev` and confirm `POST /api/careers` returns `200` with the applicant's email and resume URL in the received mail.
