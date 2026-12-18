# Analytics events and GA4 key events

Applies to every person and every AI tool changing tracking on the Aaiyeji site.

All events go through `track()` in `lib/analytics.ts`, which sends them to GA4 (through GTM's gtag) and Microsoft Clarity, on the production deploy only. Send **one event per action**: never fire a second event name for the same action, or GA4 counts it twice.

## Events

| Event | Fired when | Where | GA4 key event |
|---|---|---|---|
| `generate_lead` | Enquiry form submitted: emailed (`method: "email"`) or handed off to WhatsApp/mail (`method: "whatsapp"` / `"mailto"`) | `components/site/sections/enquiry-form.tsx` | Yes, once per event |
| `contact_click` | Click on a direct WhatsApp, email or phone link | `components/analytics/click-tracker.tsx` | Yes, once per session |
| `career_apply` | Career application sent | `components/site/careers/career-apply-form.tsx` | No: hiring is kept apart from sales leads |
| `cta_click` | Any button or link click | `components/analytics/click-tracker.tsx` | No |

Not leads: links inside `[data-no-lead]` (careers page contact buttons), elements inside `[data-no-track]`, `wa.me/?text=` share links (no number), wedding invite pages and RSVPs.

`qualify_lead` is no longer sent from the site. In GA4 it means a lead the team has qualified, not a site action.

## Rules

- Never send names, phone numbers or email addresses in event parameters.
- A new lead form fires `generate_lead` with its own `form` value, once per successful submit.
- A new key event must be added to this table and marked in GA4 Admin → Key events.
- `generate_lead` and `contact_click` go by beacon (`lib/analytics.ts`) so they reach GA4 before WhatsApp or mail opens.

## GA4 settings (property for aaiyeji.in)

- Admin → Key events: `generate_lead` (once per event) and `contact_click` (once per session). `qualify_lead` unmarked.
- Admin → Custom definitions, event scope: `form`, `method`, `cta_label`, `page_path`.
- GTM must not send these events a second time through its own GA4 event tags.

## Check after a change

`track()` does nothing on localhost and deploy previews. After the production deploy, open GTM Preview on aaiyeji.in, then submit the enquiry form, click WhatsApp and send a test career application: GA4 DebugView must show exactly one event each, with the right name.
