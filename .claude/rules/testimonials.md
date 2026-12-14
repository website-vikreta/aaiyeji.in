---
paths:
  - "lib/reels.ts"
  - "components/site/sections/reels.tsx"
  - "public/site/clients/**"
---

# Testimonials: Claude Code notes

The rule is in `.ai/standards/testimonials.md`: read it before adding or changing a testimonial. This file only adds what is specific to Claude Code.

- **Never write a quote.** If the user has not pasted the couple's own words, leave `quote` out and ask for them. Do not paraphrase, shorten or translate a quote without telling the user exactly what changed.
- **Check the invite is live** before adding the card: `curl -s -o /dev/null -w "%{http_code}" https://aaiyeji.in/to-<slug>-wedding/` must be 200 (or a 308 to the same path).
- **A demo or practice design is not a testimonial**, even if the user sends its screenshot. Say so and skip it.
- **Ask for the place** if you cannot find the district in the invite's own content; never guess one.
- **Screenshots for checking go in the scratchpad**, never in the repo.
