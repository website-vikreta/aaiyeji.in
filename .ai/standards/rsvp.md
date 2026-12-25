# RSVP for an invite

Every invite that has an RSVP section saves responses to **its own Google Sheet**. No mail, no database.

## How it works
- The invite form POSTs JSON to `/api/rsvp/send` (same origin). Body: `{ slug, name, attending: boolean, guests, phone?, message?, website }`. `website` is a hidden honeypot, always send it.
- `app/api/rsvp/send/route.ts` validates and forwards to the Apps Script web app (`apps-script/rsvp.gs`, account `aaiyeji.in@gmail.com`). Env: `RSVP_SCRIPT_URL`, `RSVP_SCRIPT_SECRET` (server only, never in client code).
- The script creates the sheet `RSVPs: <slug>` on the first RSVP, or when you ask for it (below). Columns: `time | name | phone | attending | guests | message`, and a `TOTAL COMING` row always at the end.
- Registry: the script also keeps a private sheet "Aaiyeji RSVP clients" (only `aaiyeji.in@gmail.com`): one row per invite with slug, invite link, sheet link, responses, people coming, last RSVP. It updates itself; never record sheet links in the repo (they hold guest names and phones). `scripts/rsvp-sheet.sh` prints the registry link too.
- Sharing: owned and editable only by `aaiyeji.in@gmail.com`. Everyone else (client, developers) opens the link as viewer. Never share edit access.

## Steps for a new invite
1. Add the form to the invite: name, yes/no, guest count (phone and message optional), honeypot `website`.
2. `fetch("/api/rsvp/send", ...)` with `slug: "<slug>"` (the part after `/to-`, for example `rutika-devang-wedding`).
3. Busy state on the button (spinner, no double submit) and a status line in both languages for sending, done, error. Reference: `standalone/rutika-devang-wedding/assets/main.js`.
4. Run `scripts/rsvp-sheet.sh <slug>`. It needs `RSVP_SCRIPT_URL` and `RSVP_SCRIPT_SECRET` in `.env.local` and prints `{"ok":true,"url":"..."}`.
5. Test one RSVP locally, check the row and the total in the sheet, then **give the sheet link to the user** in your reply and in the PR description.
6. Delete test rows only through the owner account; tell the user to clear them before the invite goes live.

## Rules
- Never put the secret or the script URL in the repo or in client JS.
- Do not add per-invite config, email sending or triggers. A new invite needs no change in `apps-script/rsvp.gs`.
- After editing `rsvp.gs`: Apps Script > Deploy > Manage deployments > edit > New version (URL stays the same).
