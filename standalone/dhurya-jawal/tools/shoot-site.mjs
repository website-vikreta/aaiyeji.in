// Screenshots of the site for checking. Usage: node tools/shoot-site.mjs <url> <out dir>
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
const [url, out] = process.argv.slice(2), PORT = 9388, wait = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(tmpdir() + '/shoot-')}`, '--hide-scrollbars', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
process.on('exit', () => chrome.kill());
let tabs; for (let i = 0; i < 40 && !tabs; i++) { await wait(500); tabs = await fetch(`http://localhost:${PORT}/json`).then((r) => r.json()).catch(() => null); }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.method === 'Runtime.exceptionThrown') console.log('ERROR', m.params.exceptionDetails.exception?.description); if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) console.log(m.params.response.status, m.params.response.url); pending.get(m.id)?.(m.result); };
const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true, userGesture: true })).result.value;
const snap = async (n) => writeFileSync(`${out}/${n}.png`, Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));
await send('Runtime.enable'); await send('Network.enable');
for (const [name, width, height, dpr] of [['phone', 390, 780, 2], ['laptop', 1366, 800, 1]]) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: name === 'phone' });
  await send('Page.navigate', { url }); await wait(1800); await snap(`${name}-00`);
  await js(`document.getElementById('open').click()`); await wait(900); await snap(`${name}-01`); await wait(1800); await snap(`${name}-02`);
  console.log(name, 'sideways overflow:', await js('document.documentElement.scrollWidth - innerWidth'), 'music playing:', await js(`!document.getElementById('song').paused`));
  const total = await js('document.documentElement.scrollHeight'); let n = 3;
  for (let y = height - 60; y < total; y += height - 60) { await js(`scrollTo({ top: ${y}, behavior: 'instant' })`); await wait(1300); await snap(`${name}-${String(n++).padStart(2, '0')}`); }
  await js(`document.getElementById('bless').scrollIntoView({ block: 'center', behavior: 'instant' }); document.getElementById('bless').click()`); await wait(2200); await snap(`${name}-bless`);
}
process.exit();
