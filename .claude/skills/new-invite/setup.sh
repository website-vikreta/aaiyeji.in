#!/bin/sh
# Run by the new-invite skill: setup.sh <slug> <language>   (e.g. rahul-priya mr). Starts an invite from ./template.
# language: the couple's language (mr hi gu ta te kn ml bn pa ur), or en for an English-only invite.
set -e
cd "$(dirname "$0")/../../.."
slug=${1%-wedding}; lang=$2
echo "$slug" | grep -qE '^[a-z0-9]+(-[a-z0-9]+)+$' || { echo "Slug must be like rahul-priya: lowercase names joined with hyphens"; exit 1; }
case $lang in
  mr) name=मराठी;; hi) name=हिन्दी;; gu) name=ગુજરાતી;; ta) name=தமிழ்;; te) name=తెలుగు;; kn) name=ಕನ್ನಡ;; ml) name=മലയാളം;;
  bn) name=বাংলা;; pa) name=ਪੰਜਾਬੀ;; ur) name=اردو;; en) name=English;;
  *) echo "Unknown language '$lang'. Use one of: mr hi gu ta te kn ml bn pa ur en"; exit 1;;
esac
id="$slug-wedding"; dir="standalone/$id"
if [ -e "$dir" ] || [ -e "public/to-$id" ] || [ -e "public/preview/to-$id" ] || grep -qE "[\"/-]$id[\"/]" next.config.ts; then
  echo "/to-$id/ is already taken. Pick another slug, e.g. $slug-pune"; exit 1
fi

cp -R .claude/skills/new-invite/template "$dir"; rm -rf "$dir/node_modules"
[ "$lang" = en ] && { rm -r "$dir/en"; list=singlePageInvites; } || list=twoLanguageInvites
SLUG=$slug LANG_=$lang NAME=$name LIST=$list node -e '
  const fs = require("fs"), { SLUG, LANG_, NAME, LIST } = process.env, dir = `standalone/${SLUG}-wedding/`;
  for (const f of ["package.json", "vite.config.js", "wedding.json"]) {
    let s = fs.readFileSync(dir + f, "utf8").replaceAll("__SLUG__", SLUG).replaceAll("__LANG__", LANG_).replaceAll("__LANGNAME__", NAME);
    if (f === "wedding.json") s = JSON.stringify(JSON.parse(s), null, 2) + "\n"; // drops the duplicate "en" of an English-only invite
    fs.writeFileSync(dir + f, s);
  }
  const c = fs.readFileSync("next.config.ts", "utf8"), at = c.indexOf("\n];", c.indexOf(`const ${LIST} = [`));
  if (at < 0) throw new Error(`${LIST} not found in next.config.ts`);
  fs.writeFileSync("next.config.ts", `${c.slice(0, at)}\n  "${SLUG}-wedding",${c.slice(at)}`);
'
echo "Created $dir, route /to-$id/ added to next.config.ts ($list)."
echo "Next: fill $dir/wedding.json, design it, add public/og-image.jpg, npm install && npm run build there, then scripts/check-invite.sh $slug"
