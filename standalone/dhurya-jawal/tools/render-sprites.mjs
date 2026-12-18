// Saves the film's 3D pieces as transparent PNGs for the website. Usage: node tools/render-sprites.mjs <out dir>
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
const out = resolve(process.argv[2]), PORT = 9377, wait = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, '--allow-file-access-from-files', `--user-data-dir=${mkdtempSync(tmpdir() + '/sprite-chrome-')}`, '--use-angle=metal', 'about:blank'], { stdio: 'ignore' });
process.on('exit', () => chrome.kill());
let tabs; for (let i = 0; i < 40 && !tabs; i++) { await wait(500); tabs = await fetch(`http://localhost:${PORT}/json`).then((r) => r.json()).catch(() => null); }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map(); ws.onmessage = ({ data }) => { const m = JSON.parse(data); pending.get(m.id)?.(m.result); };
const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); return r.result.value; };
await send('Page.navigate', { url: `file://${resolve(import.meta.dirname, '../video/film.html')}?sprites` }); await wait(4000);
for (const name of await js('sprite()')) { writeFileSync(`${out}/${name}.png`, Buffer.from((await js(`sprite('${name}')`)).split(',')[1], 'base64')); console.log(name); }
process.exit();
