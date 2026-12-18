---
paths:
  - "lib/analytics.ts"
  - "components/analytics/**"
  - "components/site/sections/enquiry-form.tsx"
  - "components/site/careers/career-apply-form.tsx"
---

# Analytics: Claude Code notes

Read `.ai/standards/analytics.md` before adding or renaming an event. One event per action: never fire a second event name (such as `qualify_lead`) for the same lead, and keep event names the same as websitevikreta.com, or GA4 counts every key event twice.
