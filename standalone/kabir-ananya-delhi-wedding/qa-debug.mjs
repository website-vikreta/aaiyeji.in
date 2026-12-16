import { chromium } from 'playwright'

const exe = 'D:/temp/opencode/pw-browsers/chromium-1255/chrome-win64/chrome.exe'
const browser = await chromium.launch({ executablePath: exe })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.on('console', (msg) => console.log('console:', msg.type(), msg.text()))
page.on('pageerror', (err) => console.log('pageerror:', err.message))
await page.goto('http://localhost:4040/?open=1', { waitUntil: 'networkidle' })
for (const t of [600, 1200, 2000, 3000, 4500]) {
  await page.waitForTimeout(t === 600 ? 600 : t - (t === 1200 ? 600 : t === 2000 ? 1200 : t === 3000 ? 2000 : 3000))
  const info = await page.evaluate(() => ({
    bursting: document.querySelector('.hero')?.className,
    flowers: document.querySelectorAll('.flower').length,
    rain: document.querySelectorAll('.flower-rain').length,
  }))
  console.log(t, JSON.stringify(info))
}
await browser.close()
