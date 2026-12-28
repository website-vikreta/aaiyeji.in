import { defineConfig } from 'vite';

// Inline the built stylesheet into every page, so first paint needs no extra request.
const inlineCss = () => ({
  name: 'inline-css',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const css = Object.values(bundle).filter((f) => f.fileName.endsWith('.css'));
    for (const page of Object.values(bundle).filter((f) => f.fileName.endsWith('.html'))) {
      page.source = page.source.replace(/<link rel="stylesheet"[^>]*>/g, (tag) => {
        const c = css.find((f) => tag.includes(f.fileName));
        return c ? `<style>${c.source}</style>` : tag;
      });
    }
    for (const c of css) delete bundle[c.fileName];
  },
});

// Link previews: crawlers don't run JS, so /en gets its own copy of the page with English meta, and the
// Hindi default page gets Hindi meta + og-hi.jpg. index.html holds the English meta.
const URL = 'https://aaiyeji.in/to-pruthviraj-tejal-wedding';
const EN_TITLE = 'Pruthviraj &amp; Tejal · Wedding Invitation';
const EN_DESC = 'You are warmly invited to the wedding of Pruthviraj &amp; Tejal. 16 February 2027, The Backwoods Emerald Resort, Jamner, Jalgaon.';
const HI_TITLE = 'चि. पृथ्वीराजसिंह और चि.सौ.का. तेजल · शुभ विवाह निमंत्रण';
const HI_DESC = 'चि. पृथ्वीराजसिंह और चि.सौ.का. तेजल के शुभ विवाह में आप सादर आमंत्रित हैं। 16 फ़रवरी 2027, द बैकवुड्स एमराल्ड रिज़ॉर्ट, जामनेर, जि. जळगाव।';
const ALT = `<link rel="alternate" hrefLang="en" href="${URL}"/>`;
const ALTS = `<link rel="alternate" hrefLang="hi" href="${URL}"/><link rel="alternate" hrefLang="en" href="${URL}/en"/><link rel="alternate" hrefLang="x-default" href="${URL}"/>`;
const swap = (html, pairs) => pairs.reduce((h, [a, b]) => {
  if (!h.includes(a)) throw new Error(`lang-pages: missing ${a}`);
  return h.split(a).join(b);
}, html);
const langPages = () => ({
  name: 'lang-pages',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const page = bundle['index.html'];
    const html = String(page.source).replace(ALT, ALTS);
    page.source = swap(html, [
      ['<html lang="en"', '<html lang="hi"'], [EN_TITLE, HI_TITLE], [EN_DESC, HI_DESC],
      ['content="en_IN"', 'content="hi_IN"'], ['/img/og.jpg"', '/img/og-hi.jpg"'],
    ]);
    this.emitFile({ type: 'asset', fileName: 'en/index.html', source: swap(html, [
      [`<link rel="canonical" href="${URL}"/>`, `<link rel="canonical" href="${URL}/en"/>`],
      [`<meta property="og:url" content="${URL}"/>`, `<meta property="og:url" content="${URL}/en"/>`],
    ]) });
  },
});

// Standalone build, served by the aaiyeji Next app:
//   /to-pruthviraj-tejal-wedding -> index.html (Hindi), /to-pruthviraj-tejal-wedding/en -> en/index.html
//   (the page switches language itself from the URL)
export default defineConfig({
  plugins: [inlineCss(), langPages()],
  base: '/to-pruthviraj-tejal-wedding/',
  build: {
    // canvas curtain, offset-path butterflies and container units: modern browsers only
    target: ['es2020', 'safari16', 'chrome108', 'firefox110'],
    cssTarget: ['safari16', 'chrome108', 'firefox110'],
    outDir: '../../public/to-pruthviraj-tejal-wedding',
    emptyOutDir: true,
  },
});
