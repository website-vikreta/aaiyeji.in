#!/bin/sh
# Usage: scripts/check-invite.sh <slug>   (e.g. meera-kabir). Exits 1 if the invite breaks the standards.
cd "$(dirname "$0")/.." || exit 1
slug=${1%-wedding}; id="$slug-wedding"; d="public/to-$id"; fail=0
no() { echo "FAIL $1"; fail=1; }
[ -n "$slug" ] && [ -d "$d" ] || { echo "FAIL no $d"; exit 1; }

# Skeleton: source, route, footer
[ -d "standalone/$id" ] || no "no source in standalone/$id"
grep -q "\"$id\"" next.config.ts || no "$id has no route in next.config.ts"
grep -rqiE --include='*.html' --include='*.js' 'made with love by' "$d" && grep -rqE --include='*.html' --include='*.js' 'https://aaiyeji\.in/?["'"'"'`\\]' "$d" || no "no footer credit: Made with love by Aaiyeji.in (linked to https://aaiyeji.in)"
two=$(sed -n '/const twoLanguageInvites/,/^];/p' next.config.ts | grep -c "\"$id\"")
[ "$two" = 0 ] || git ls-files --error-unmatch "$d/en/index.html" >/dev/null 2>&1 || no "$d/en/index.html is not in git: git add -f it"

# Images
bad=$(find "$d" ! -name 'og*' \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.gif' \) ); [ -z "$bad" ] || no "not webp:
$bad"
big=$(find "$d" -iname '*.webp' -size +300k); [ -z "$big" ] || no "webp over 300 KB:
$big"

# Pages
for f in "$d/index.html" "$d/en/index.html"; do
  [ -f "$f" ] || { [ "$f" = "$d/index.html" ] && no "no $f"; continue; }
  for k in '<title>' 'name="description"' 'og:image' 'rel="canonical"' '/brand-assets/aaiyeji-favicon.svg' '<html[^>]* lang="[a-z]'; do grep -q "$k" "$f" || no "$f missing $k"; done
  grep -q '—' "$f" && no "$f has an em dash"
  grep -q 'TODO' "$f" && no "$f still has TODO text"
  # A relative path loads on /to-x-wedding/ but breaks without the slash and on /en
  rel=$(grep -oE '(src|href)="[^"]+"' "$f" | grep -vE '="(/|#|\?|[a-z]+:)'); [ -z "$rel" ] || no "$f has relative paths, start them with /to-$id/:
$rel"
  og=$(grep -oE "/to-$id/[^\"]*og[^\"]*\.(jpg|webp)" "$f" | head -1); [ -z "$og" ] || [ -f "public$og" ] || no "$f share image does not exist: public$og"
done
[ "$two" = 0 ] || ! [ -f "$d/en/index.html" ] || grep -q '<html[^>]* lang="en' "$d/en/index.html" || no "$d/en/index.html must have lang=\"en\""
[ $fail = 0 ] && echo "OK $slug"; exit $fail
