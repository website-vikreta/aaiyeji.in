# चि. धुर्य: जावळाचा सोहळा

Marathi invitation website (`site/`, plain HTML, no build) and a 35 s film. Child's photos: keep this folder private, never in the public aaiyeji repo.

- `client/`: everything the client sent (card, script screenshots, 19 photos). Never edit these. `16-...-DO-NOT-USE` is shirtless: do not publish.
- `video/reel.html`: the current film, made from the website's own art and styles (render command at its top). `reel.mp4` is 1440x2560 at 60 fps, `reel-whatsapp.mp4` is 1080x1920. `film.*` is the old 3D film; `reel-v1.html` and `reel-v2.html` are earlier looks and no longer render with the new site files.
- `tools/make-music.py`: the original bansuri track (free to use).

## Website
- Run: `cd site && python3 -m http.server 4179`. Edit `index.html`, `style.css`, `app.js`.
- Look: one fixed sheet of light watercolour. Opening: a tap lets two feathers glide apart, coloured dust gathers into Dhurya's photo (`birth.js`, WebGL), he moves to the top, bells and flowers arrive. In the hero only the words change on scroll. Sizes hang on `--u` in `style.css`.
- New pictures: put `light-1-feather.png` ... `light-5-bells-leaves.png` (prompts in `IMAGE-PROMPTS.md`) into `client/art/`, run `python tools/make-stage.py`; missing ones keep a stand-in. When picture 5 is there, add the six `.side` images to `index.html` (styles are ready).
- `video/reel.html` still has the previous opening and must be rebuilt on the new hero.
- Hero art: `client/art/light-*.png` (Gemini, two sets) cut into moving pieces by `tools/make-stage.py`; each piece swings from its own root (`.deco` in `style.css`).
- Kanha (`client/art/kanha.png`, a painted figure, not Dhurya) and the six small paintings: `tools/make-figures.py`.
- Album photos: `tools/make-photos.py` (crop, enlarge, sharpen). Warkari card: `tools/make-warkari.py` (real photo with the dholki, cut out locally).
- Place and meal cards: painted arch and meadow, both made by `tools/make-figures.py`.
- First screen: a tap anywhere opens it; the frosted glass oval is CSS (`#open`). It is shown once paper, feathers and font are loaded (`lit` in `app.js`), the rest loads right after. Run `tools/slim.py` after any other make-*.py tool.
- Sections after the hero (`.land` in `style.css`) each have their own colours; `tools/make-edges.py` makes their torn edges (vector) and the cloud texture. `tools/make-tile.py` makes the pattern behind the album.
- Other art: `tools/make-light.py` draws the old feather and paper (do not run it again, it overwrites the new ones), cuts the marigold toran out of `client/art/hero-tall.png` and cleans Dhurya's cut-out (real photo, only the background is removed; `tools/cutout.swift` runs on the Mac, no upload). Peacock and calf: `tools/make-art.py`. Link preview: `tools/og.html`.
- Backups: `site-v1-doors/` (maroon doors), `site-v2-krishna/` (Krishna on screens 2 and 3), `site-v3-frames/` (photos in gold frames), `site-v4-room/` (room first, hard section edges), `site-v5-smooth/` (blurred sides on laptop), `site-v6-wide/` (hero taller than the screen), `site-v7-hero/` (old brown scenes), `site-v8-wada/` (painted wada scenes; `kurta.webp` is made from it), `site-v9-feather/` (feathers behind Dhurya; stand-in art comes from it).
- Photos and other art: `tools/render-sprites.mjs` then `tools/make-site-assets.py`. Fonts: Laila Bold and SemiBold (SIL Open Font License), Marathi and English in one family.
- The link preview image assumes https://aaiyeji.in/to-dhurya-jawal/ ; change `og:image` if the address changes.

## Details from the client's card
- मुलगा: चि. धुर्य. आई-वडील: सौ. प्रियंका व पवन शैलेंद्र पाटील
- मिती माघ शु. ६, शके १९४८ (correct for Feb 2027, शके changes at गुढीपाडवा; the client's first card said १९४७; printed cards say १९४८), शुक्रवार, दि. १२-०२-२०२७
- स्थळ: अग्रसेन भवन, रावेर
- स्नेहभोजन: १२-०२-२०२७, सकाळी ११ ते दुपारी २ (**ceremony time not given**)
- आगमनाभिलाषी: सौ. पुष्पलता वाणी, गोपाल गणपती वाणी
- The full family list, firm and phone numbers are on `client/card.png`.


- Live: https://to-dhurya-jawal.vercel.app (Vercel CLI from `site/`, `vercel deploy --prod`). Deploy only when the user asks.
