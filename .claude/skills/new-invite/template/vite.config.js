import fs from 'node:fs'
import { defineConfig } from 'vite'

// Fixed for every invite: the route, the output folder and the way pages are filled. Change the design, not this file.
const base = '/to-__SLUG__-wedding/'
const { dateISO, languages } = JSON.parse(fs.readFileSync(new URL('./wedding.json', import.meta.url), 'utf8'))
const [first, ...others] = Object.keys(languages)

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const pathOf = (lang) => base + (lang === first ? '' : `${lang}/`)

function fill(lang) {
  const t = languages[lang]
  const other = lang === first ? others[0] : first
  const html = {
    events: t.events.map((e) => `<li><h3>${esc(e.name)}</h3><p>${esc(e.date)}</p><p>${esc(e.time)}</p><p>${esc(e.place)}</p></li>`).join('\n'),
    otherLanguage: other ? `<a href="${pathOf(other)}" lang="${other}" hreflang="${other}">${esc(languages[other].languageName)}</a>` : '',
  }
  const text = { ...t, lang, dateISO, base, url: `https://aaiyeji.in${pathOf(lang)}` }
  return fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (key in html) return html[key]
    if (typeof text[key] !== 'string') throw new Error(`wedding.json: "${key}" is missing for "${lang}"`)
    return esc(text[key])
  })
}

export default defineConfig({
  base,
  // en/index.html is only an entry file: both pages are written from index.html, so they can never drift apart.
  plugins: [{ name: 'fill-pages', transformIndexHtml: { order: 'pre', handler: (_, ctx) => fill(ctx.path.includes('/en/') ? 'en' : first) } }],
  build: {
    outDir: '../../public/to-__SLUG__-wedding',
    emptyOutDir: true,
    rollupOptions: { input: ['index.html', ...others.map((lang) => `${lang}/index.html`)] },
  },
})
