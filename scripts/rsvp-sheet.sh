#!/usr/bin/env bash
# Prints the RSVP sheet link for an invite (creates the sheet if it does not exist yet) and
# adds the invite to the separate "Aaiyeji RSVP clients" sheet when REGISTRY_SCRIPT_URL is set.
# Usage: scripts/rsvp-sheet.sh <slug>      e.g. rutika-devang-wedding
set -euo pipefail
slug="${1:?usage: scripts/rsvp-sheet.sh <slug>}"
cd "$(dirname "$0")/.."
# value from the environment (CI) or from .env.local (developer machine)
env_get() { local v="${!1:-}"; [ -n "$v" ] && { echo "$v"; return; }; [ -f .env.local ] && { grep "^$1=" .env.local | head -1 | cut -d= -f2- || true; }; return 0; }

out=$(curl -sL "$(env_get RSVP_SCRIPT_URL)" -d "{\"secret\":\"$(env_get RSVP_SCRIPT_SECRET)\",\"action\":\"sheet\",\"slug\":\"$slug\"}")
echo "$out"

# registry: best effort, never fails the command
reg=$(env_get REGISTRY_SCRIPT_URL)
if [ -n "$reg" ]; then
  url=$(printf '%s' "$out" | sed -n 's/.*"url":"\([^"]*\)".*/\1/p')
  curl -sL "$reg" -d "{\"secret\":\"$(env_get REGISTRY_SCRIPT_SECRET)\",\"slug\":\"$slug\",\"sheet\":\"$url\"}" || true
  echo
else
  echo "(registry skipped: REGISTRY_SCRIPT_URL not set in .env.local)"
fi
