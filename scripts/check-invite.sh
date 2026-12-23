#!/bin/sh
# Usage: scripts/check-invite.sh <slug>   (e.g. meera-kabir). Exits 1 if the invite breaks the standards.
d="public/to-$1-wedding"; fail=0
[ -d "$d" ] || { echo "FAIL no $d"; exit 1; }
bad=$(find "$d" ! -name 'og-image*' \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.gif' \) ); [ -z "$bad" ] || { echo "FAIL not webp:"; echo "$bad"; fail=1; }
big=$(find "$d" -iname '*.webp' -size +300k); [ -z "$big" ] || { echo "FAIL webp over 300 KB:"; echo "$big"; fail=1; }
for f in "$d/index.html" "$d/en/index.html"; do
  [ -f "$f" ] || { echo "NOTE no $f (ok for one-language invites)"; continue; }
  for k in '<title>' 'name="description"' 'og:image' 'rel="canonical"' 'aaiyeji-favicon.svg'; do grep -q "$k" "$f" || { echo "FAIL $f missing $k"; fail=1; }; done
  grep -q '—' "$f" && { echo "FAIL $f has an em dash"; fail=1; }
done
[ $fail = 0 ] && echo "OK $1"; exit $fail
