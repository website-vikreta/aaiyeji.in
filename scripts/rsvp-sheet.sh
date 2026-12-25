#!/usr/bin/env bash
# Prints the RSVP sheet link for an invite (creates the sheet if it does not exist yet).
# Usage: scripts/rsvp-sheet.sh <slug>      e.g. rutika-devang-wedding
set -euo pipefail
slug="${1:?usage: scripts/rsvp-sheet.sh <slug>}"
cd "$(dirname "$0")/.."
url=$(grep '^RSVP_SCRIPT_URL=' .env.local | cut -d= -f2-)
secret=$(grep '^RSVP_SCRIPT_SECRET=' .env.local | cut -d= -f2-)
curl -sL "$url" -d "{\"secret\":\"$secret\",\"action\":\"sheet\",\"slug\":\"$slug\"}"
echo
