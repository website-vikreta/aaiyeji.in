# Analytics events and GA4 key events

Applies to every person and every AI tool changing tracking on the Aaiyeji site.

Key events count **submitted forms only**: the enquiry form and the career form. Clicks are never key events. Event names match websitevikreta.com, so both GA4 properties read the same way.

All events go through `track()` in `lib/analytics.ts`, which sends them to GA4 (through GTM's gtag) and Microsoft Clarity, on the production deploy only. Send **one event per action**: never fire a second event name for the same action, or GA4 counts it twice.

## Events

| Event | Fired when | Where | GA4 key event |
|---|---|---|---|
| `contact_form_submit` | Enquiry form submitted: emailed (`method: "email"`) or handed off to WhatsApp/mail (`method: "whatsapp"` / `"mailto"`) | `components/site/sections/enquiry-form.tsx` | Yes, once per event |
| `whatsapp_click` / `call_click` / `email_click` | Click on a direct WhatsApp, phone or email link | `components/analytics/click-tracker.tsx` | No: a click is not a submitted form |
| `job_application_submit` | Career application sent | `components/site/careers/career-apply-form.tsx` | Yes, once per event |
| `cta_click` | Any button or link click | `components/analytics/click-tracker.tsx` | No |

Not leads: links inside `[data-no-lead]` (careers page contact buttons), elements inside `[data-no-track]`, `wa.me/?text=` share links (no number), wedding invite pages and RSVPs.

`qualify_lead` is no longer sent from the site. In GA4 it means a lead the team has qualified, not a site action.

## Rules

- Never send names, phone numbers or email addresses in event parameters.
- A new lead form fires `contact_form_submit` with its own `form` value, once per successful submit.
- A new key event must be added to this table and marked in GA4 Admin → Key events.
- `contact_form_submit` and the three contact clicks go by beacon (`lib/analytics.ts`) so they reach GA4 before WhatsApp or mail opens.

## GA4 settings (property for aaiyeji.in)

- Admin → Key events: `contact_form_submit` and `job_application_submit`, both once per event. Unmark the old `generate_lead` and `qualify_lead`.
- To tell client leads from job applications, split key events by **Event name** in reports.
- Admin → Custom definitions, event scope: `form`, `method`, `cta_label`, `page_path`.
- GTM must not send these events a second time through its own GA4 event tags.

## Check after a change

`track()` does nothing on localhost and deploy previews. After the production deploy, open GTM Preview on aaiyeji.in, then submit the enquiry form, click WhatsApp and send a test career application: GA4 DebugView must show exactly one event each, with the right name.
