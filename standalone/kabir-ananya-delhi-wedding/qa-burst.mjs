import { chromium } from 'playwright'

const exe = 'D:/temp/opencode/pw-browsers/chromium-1255/chrome-win64/chrome.exe'
const out = 'D:/temp/opencode/qa'
const browser = await chromium.launch({ executablePath: exe })

for (const [name, viewport] of [
  ['m', { width: 390, height: 844 }],
  ['d', { width: 1440, height: 900 }],
]) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 })
  await page.goto('http://localhost:4040/?open=1', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  await page.screenshot({ path: `${out}/burst-${name}-hit.png` })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${out}/burst-${name}-rain.png` })

  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2))
  await page.waitForTimeout(6000)
  const before = await page.$$eval('.flower', (els) => els.length)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(2200)
  const after = await page.$$eval('.flower', (els) => els.length)
  await page.screenshot({ path: `${out}/burst-${name}-again.png` })
  console.log(name, 'flowers before re-entry:', before, '| after re-entry:', after)
  await page.close()
}

await browser.close()
console.log('done')
