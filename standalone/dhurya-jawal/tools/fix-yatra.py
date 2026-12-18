# Yatra One's Marathi language entry lacks the joining rules, so on lang="mr" pages श्री breaks apart. Use the default rules instead
# (its own variant of ल also has no half form, which broke आपल्या).
from pathlib import Path
from fontTools.ttLib import TTFont
root = Path(__file__).parent.parent; f = TTFont(root / 'video/fonts/Yatra.ttf')
for tag in ('GSUB', 'GPOS'):
  for s in f[tag].table.ScriptList.ScriptRecord:
    base = s.Script.DefaultLangSys
    for l in s.Script.LangSysRecord:
      if base: l.LangSys.FeatureIndex = list(base.FeatureIndex); l.LangSys.FeatureCount = len(l.LangSys.FeatureIndex); print(tag, s.ScriptTag, l.LangSysTag, 'fixed')
f.flavor = 'woff2'; f.save(root / 'site/fonts/Yatra.woff2')
