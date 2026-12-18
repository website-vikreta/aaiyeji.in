// Films an HTML video page (every move a CSS animation) into an MP4 of the same name, frame by frame.
// Usage: node tools/render-video.mjs [page.html] [seconds] [song.mp3] [song start s] [--stills=3,8.5,12]
//   default: video/invite.html, 26.3 s, the site's song from 0
//   --scale=1.3333 (1440x2560) --fps=60 --crf=15 for a master
//   --stills saves those moments as JPGs next to the page instead of the film
// Needs Google Chrome and ffmpeg.
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const PAGE = resolve(args[0] ?? `${ROOT}/video/invite.html`), OUT = PAGE.replace(/\.html$/, '');
const SECONDS = Number(args[1] ?? 26.3), SONG = resolve(args[2] ?? `${ROOT}/src/music/wedding-reel.mp3`), SONG_AT = Number(args[3] ?? 0);
const opt = (n, d) => Number(process.argv.find((a) => a.startsWith(`--${n}=`))?.split('=')[1] ?? d);
const FPS = opt('fps', 30), SCALE = opt('scale', 1), PORT = 9361;
const stills = process.argv.find((a) => a.startsWith('--stills='))?.slice(9).split(',').map(Number);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = mkdtempSync(tmpdir() + '/invite-chrome-');
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, '--allow-file-access-from-files', `--user-data-dir=${profile}`, '--hide-scrollbars', '--use-angle=metal', 'about:blank'], { stdio: 'ignore' });
process.on('exit', () => chrome.kill()); // also when a frame fails
let tabs;
for (let i = 0; i < 40 && !tabs; i++) { await wait(500); tabs = await fetch(`http://localhost:${PORT}/json`).then((r) => r.json()).catch(() => null); }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = ({ data }) => { const m = JSON.parse(data);
  if (m.method === 'Runtime.exceptionThrown') console.error('PAGE ERROR', m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && /error|warning/.test(m.params.type)) console.error('PAGE', m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 900));
  pending.get(m.id)?.(m.result); };
const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = (expression) => send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });

await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: SCALE, mobile: false });
await send('Page.navigate', { url: `file://${PAGE}` });
await wait(1500);
await js(`Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode().catch(() => {}))])`);
await js(`document.getAnimations().forEach((a) => a.pause())`);

const shot = async (t, file) => {
  await js(`document.getAnimations().forEach((a) => (a.currentTime = ${t * 1000})); new Promise(requestAnimationFrame)`);
  // a WebGL page draws its own frame: window.renderAt(seconds)
  const drawn = await js(`window.renderAt ? renderAt(${t}).catch((e) => e.stack) : 'ok'`);
  if (drawn.result?.value !== 'ok') throw new Error(drawn.result?.value ?? JSON.stringify(drawn));
  writeFileSync(file, Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 98 })).data, 'base64'));
};

if (stills) {
  for (const t of stills) await shot(t, `${OUT}-${t}.jpg`);
} else {
  const frames = mkdtempSync(tmpdir() + '/invite-frames-');
  const total = Math.round(SECONDS * FPS);
  for (let f = 0; f < total; f++) await shot(f / FPS, `${frames}/${String(f).padStart(4, '0')}.jpg`);
  mkdirSync(`${ROOT}/video`, { recursive: true });
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', `${frames}/%04d.jpg`, '-ss', String(SONG_AT), '-i', SONG,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', String(opt('crf', 20)), '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-preset', 'slow', '-movflags', '+faststart',
    '-c:a', 'aac', '-b:a', '256k', '-af', `afade=t=in:d=0.8,afade=t=out:st=${SECONDS - 1.5}:d=1.5`, '-shortest', `${OUT}.mp4`]);
  rmSync(frames, { recursive: true });
}
chrome.kill();
await new Promise((r) => chrome.once('exit', r));
rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
process.exit(0);
