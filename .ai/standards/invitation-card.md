# Invitation card (image for WhatsApp and print)

This is the still card the family forwards on WhatsApp next to the invite link. It is not the website and not the 28 s invitation video. It is made by an image model (Gemini), from a prompt written here.

## Format
- **9:16 portrait** (1080×1920 minimum; ask Gemini for the highest resolution it gives). Only use A4 (1:1.414) when the family asks for a print card.
- JPG, quality 90 or more. Deliver it to `~/Downloads/<slug>-invitation-card.jpg`.
- **No border frame** (no gold rule or box around the card) unless the user asks for one. Let the art bleed off the edges.
- The card has its own look. It takes the invite's palette and culture, but it must not copy the website's sections or art. The family wants a card, not a screenshot.

## Workflow
1. **Facts come from the invite's `src/content.js`** (default language block): names with honorifics (चि. / चि.सौ.का.), parents, home towns, every event with day, date and time, venue, hosts. Never invent a name, a time, a relative or a line of blessing. Missing fact → `[...]` blank in the prompt, and tell the user.
2. **Pick the culture and theme** from the couple and the user's words (Rajputana, Maharashtrian, Kerala and so on). Name concrete motifs: architecture, animals, textiles, flowers, ritual objects. State what to avoid.
3. **Write the prompt** into the invite's `IMAGE-PROMPTS.md` (never paste it in chat). It must be 100+ lines and use the same section order as the reference below.
4. **Two prompts, every time:**
   - **A: full card with text.** Gemini writes the Devanagari.
   - **B: same art, centre left blank.** This is the fallback. We set the text ourselves in HTML (Tiro Devanagari from the invite's `public/fonts`) and shoot the card with headless Chrome at 2x.
5. When the image arrives, **check every word against content.js letter by letter** (matras, nuktas, conjuncts such as ृ, ्व, ज्ञ). Image models garble Devanagari often. If even one word is wrong, use B plus the HTML text. Never ship a misspelt name.
6. Remove the Gemini star (`prep.py` `unmark()` in the invite's art-src, or a mirrored patch), export the JPG, view it, then report.

## Prompt layout (in this order)
```
<one paragraph: what it is, culture, aspect ratio, premium printed quality, painting medium>

FRAME & ARTWORK:
<background ground and paper, where the art sits (top, sides, bottom), every motif with count and position,
 the clear area kept for text, lighting, mood. "No deity / no human figures" unless asked>

PALETTE: <5-7 colours with hex>. <colours to avoid>.

TEXT: <language and script only, "perfectly spelled, exactly as given", centred, colours for body and headings,
 font style (traditional Devanagari serif like Tiro Devanagari Hindi/Marathi), names largest>. Top to bottom:
1. "<exact string>" (size, colour)
2. ...

COMPOSITION RULES:
All text inside the clear area, never touching art or edges, nothing cropped. Names are the focus; schedule
readable on a phone. No English or Latin letters, no people, no photos, no watermark, no signature,
no extra or invented words.
```
Then add the long detailed sections the memory rule asks for: style, every element, background, negatives, quality.

## Text rules
- Copy strings from content.js exactly. Digits stay the way the invite writes them (the Hindi invites use 16, 2027).
- No em dashes (`—`), not even inside the card text. Separate schedule parts with ` · `.
- Keep it short. One schedule line per event: `<event> · <day>, <date> · <time>`. Leave the time out when the family gave none.
- Write each name with its honorific: `चि. <groom>` and `चि.सौ.का. <bride>` (Marathi: `चि.सौ.कां.`).
