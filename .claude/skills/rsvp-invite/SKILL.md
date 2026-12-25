---
name: rsvp-invite
description: Add or change the RSVP section of a wedding invite so responses land in its own Google Sheet (owned by aaiyeji.in@gmail.com, everyone else view-only, TOTAL COMING row at the end). Use whenever an invite gets an RSVP form, and end by giving the user the sheet link.
---

# RSVP for an invite

Read and follow `.ai/standards/rsvp.md` (single source of truth). Short version:

1. Form with name, yes/no, guests, honeypot `website`; POST to `/api/rsvp/send` with the invite slug; busy button and a status line in each language.
2. `scripts/rsvp-sheet.sh <slug>` creates the invite's sheet and prints its link.
3. Test one submit locally, confirm the row and `TOTAL COMING` in the sheet.
4. Reply with the sheet link (view-only for everyone but `aaiyeji.in@gmail.com`) and put it in the PR.
