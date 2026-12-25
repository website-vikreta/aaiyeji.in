# RSVP for an invite

Every invite that has an RSVP section saves responses to **its own Google Sheet**. No mail, no database.

## How it works
- The invite form POSTs JSON to `/api/rsvp/send` (same origin). Body: `{ slug, name, attending: boolean, guests, phone?, message?, website }`. `website` is a hidden honeypot, always send it.
- `app/api/rsvp/send/route.ts` validates and forwards to the Apps Script web app (`apps-script/rsvp.gs`, account `aaiyeji.in@gmail.com`). Env: `RSVP_SCRIPT_URL`, `RSVP_SCRIPT_SECRET` (server only, never in client code).
- The script creates the sheet `RSVPs: <slug>` on the first RSVP, or when you ask for it (below). Columns: `time | name | phone | attending | guests | message`, and a `TOTAL COMING` row always at the end.
- Client list: a **separate** sheet "Aaiyeji RSVP clients" (script `apps-script/registry.gs`, its own Apps Script project, private to `aaiyeji.in@gmail.com`) has one row per invite: added, slug, invite link, rsvp sheet link. It is not connected to the RSVP script or sheets. It fills itself: the workflow `.github/workflows/rsvp-registry.yml` runs on every push to `main`, finds every invite under `public/to-*` that calls `/api/rsvp/send`, creates its RSVP sheet if missing and adds it to the list (a slug already listed is skipped, so no duplicates). Needs GitHub repo secrets `RSVP_SCRIPT_URL`, `RSVP_SCRIPT_SECRET`, `REGISTRY_SCRIPT_URL`, `REGISTRY_SCRIPT_SECRET`. `scripts/rsvp-sheet.sh <slug>` adds the row (needs `REGISTRY_SCRIPT_URL` and `REGISTRY_SCRIPT_SECRET` in `.env.local`, developer machines only, never in prod). Never record sheet links in the repo; they hold guest names and phones.
- Sharing: owned and editable only by `aaiyeji.in@gmail.com`. Everyone else (client, developers) opens the link as viewer. Never share edit access.

## Steps for a new invite
1. Add the form to the invite: name, yes/no, guest count (phone and message optional), honeypot `website`.
2. `fetch("/api/rsvp/send", ...)` with `slug: "<slug>"` (the part after `/to-`, for example `rutika-devang-wedding`).
3. Busy state on the button (spinner, no double submit) and a status line in both languages for sending, done, error. Reference: `standalone/rutika-devang-wedding/assets/main.js`.
4. Run `scripts/rsvp-sheet.sh <slug>`. It creates the invite's sheet, prints `{"ok":true,"url":"..."}` and adds the invite to the client list sheet.
5. Test one RSVP locally, check the row and the total in the sheet, then **give the sheet link to the user** in your reply and in the PR description.
6. Delete test rows only through the owner account; tell the user to clear them before the invite goes live.

## Rules
- Never put the secret or the script URL in the repo or in client JS.
- Do not add per-invite config, email sending or triggers. A new invite needs no change in `apps-script/rsvp.gs`.
- After editing `rsvp.gs`: Apps Script > Deploy > Manage deployments > edit > New version (URL stays the same).
