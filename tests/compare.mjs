// Comparison test: plays the same gestures on the reference version (tests/REFERENCE, a commit)
// and on the working copy, in 5 screen sizes, and fails if any checkpoint differs on screen,
// in the page, in the audio graph or in the players.
//   node tests/compare.mjs          reference vs working copy (what CI runs)
//   node tests/compare.mjs --self   reference vs itself (checks the test is stable)
//   node tests/compare.mjs --ref <commit>   another commit vs working copy (diagnosis only)
import { chromium } from 'playwright';
import { execSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scenario } from './scenario.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const OUT = join(HERE, 'out');
const ORIGIN = 'https://mikombo.test'; // secure context, like the real address (clipboard, wake lock)
const VIEWPORTS = {
  'phone portrait': { width: 412, height: 915 },
  'phone landscape': { width: 915, height: 412 },
  'tablet portrait': { width: 800, height: 1280 },
  'tablet landscape': { width: 1280, height: 800 },
  'computer': { width: 1440, height: 900 }
};
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

function referenceDir() {
  // --ref <commit> compares against another commit (for diagnosis only; CI always uses tests/REFERENCE)
  const i = process.argv.indexOf('--ref');
  const ref = i > 0 ? process.argv[i + 1] : readFileSync(join(HERE, 'REFERENCE'), 'utf8').trim().split(/\s/)[0];
  const dir = mkdtempSync(join(tmpdir(), 'mikombo-ref-'));
  execSync(`git archive ${ref} | tar -x -C "${dir}"`, { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
  return { dir, ref };
}

async function run(browser, dir, viewport) {
  // fixed time zone (dates are frozen in instrument.js), so logged times match between runs;
  // clipboard allowed, so COPY on the error log can be checked. Not Playwright's clock: it makes drags unrepeatable.
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, timezoneId: 'Europe/Lisbon',
    permissions: ['clipboard-read', 'clipboard-write'] });
  // serve the version from disk at a fixed address; nothing else is reachable (no fonts, no network)
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== ORIGIN) return route.abort();
    const file = join(dir, url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname));
    if (!file.startsWith(dir) || !existsSync(file)) return route.fulfill({ status: 404, body: 'not found' });
    return route.fulfill({ status: 200, body: readFileSync(file), contentType: TYPES[extname(file)] || 'application/octet-stream' });
  });
  await context.addInitScript({ path: join(HERE, 'instrument.js') });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(ORIGIN + '/');
  const shots = [];
  await scenario(page, async (name, opt = {}) => {
    const o = { times: true, media: true, audio: true, ...opt };
    // the whole body, one entry per top-level element, so a new or missing element shows by name
    const dom = await page.evaluate((times) => {
      const parts = {};
      for (const el of document.body.children) {
        const src = el.getAttribute('src') || el.getAttribute('href');
        let key = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (src ? '[' + src.split('?')[0] + ']' : '');
        while (key in parts) key += '+';
        const c = el.cloneNode(true);
        if (!times) c.querySelectorAll('.prog').forEach((e) => e.remove());
        parts[key] = c.outerHTML;
      }
      return parts;
    }, o.times);
    const state = {
      dom,
      audio: o.audio ? await page.evaluate(() => window.__mikombo.audio()) : 'not compared',
      media: o.media ? await page.evaluate((t) => window.__mikombo.media(t), o.times) : 'not compared',
      errors: [...errors],
      extra: o.extra === undefined ? null : o.extra
    };
    const mask = o.times ? [] : [page.locator('.prog')];
    // what is on screen only: a full-page capture resizes the window and shifts layouts that use vh;
    // the rest of the page is covered by the DOM snapshot
    const png = await page.screenshot({ animations: 'disabled', caret: 'hide', mask });
    shots.push({ name, state, png });
  });
  await context.close();
  return shots;
}

async function pixelDiff(page, a, b) {
  return page.evaluate(async ([a, b]) => {
    const load = (src) => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    if (ia.width !== ib.width || ia.height !== ib.height) return { size: `${ia.width}×${ia.height} vs ${ib.width}×${ib.height}`, count: -1 };
    const read = (img) => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const g = c.getContext('2d'); g.drawImage(img, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; };
    const da = read(ia), db = read(ib);
    let count = 0;
    for (let i = 0; i < da.length; i += 4) {
      if (Math.abs(da[i] - db[i]) > 8 || Math.abs(da[i + 1] - db[i + 1]) > 8 || Math.abs(da[i + 2] - db[i + 2]) > 8) count++;
    }
    return { count };
  }, ['data:image/png;base64,' + a.toString('base64'), 'data:image/png;base64,' + b.toString('base64')]);
}

function firstDiff(a, b) {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const from = Math.max(0, i - 80);
  return `reference: …${a.slice(from, i + 80)}…\n      candidate: …${b.slice(from, i + 80)}…`;
}

const self = process.argv.includes('--self');
const { dir: refDir, ref } = referenceDir();
const candDir = self ? refDir : ROOT;
console.log(`Reference ${ref}${self ? ' vs itself' : ' vs working copy'}`);
rmSync(OUT, { recursive: true, force: true });
// software rendering with fixed colour and font settings, so the same page gives the same pixels
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required',
  '--disable-gpu', '--disable-partial-raster', '--disable-skia-runtime-opts', '--force-color-profile=srgb', '--font-render-hinting=none'] });
const helper = await browser.newPage();
const t0 = Date.now();
// the five screen sizes run side by side; inside each, reference first, then the candidate
const results = await Promise.all(Object.entries(VIEWPORTS).map(async ([vname, viewport]) =>
  ({ vname, A: await run(browser, refDir, viewport), B: await run(browser, candDir, viewport) })));
let failures = 0;
for (const { vname, A, B } of results) {
  const problems = [];
  if (A.length !== B.length) problems.push(`checkpoints: ${A.length} vs ${B.length}`);
  for (let i = 0; i < Math.min(A.length, B.length); i++) {
    const a = A[i], b = B[i], found = [];
    for (const key of new Set([...Object.keys(a.state.dom), ...Object.keys(b.state.dom)])) {
      const da = a.state.dom[key], db = b.state.dom[key];
      if (da === undefined) found.push(`dom: ${key} only in the candidate`);
      else if (db === undefined) found.push(`dom: ${key} only in the reference`);
      else if (da !== db) found.push(`dom: ${key} differs\n      ${firstDiff(da, db)}`);
    }
    for (const k of ['audio', 'media', 'errors', 'extra']) {
      const sa = JSON.stringify(a.state[k], null, 1), sb = JSON.stringify(b.state[k], null, 1);
      if (sa !== sb) found.push(`${k} differs\n      ${firstDiff(sa, sb)}`);
    }
    const px = await pixelDiff(helper, a.png, b.png);
    if (px.count !== 0) found.push(px.size ? `screen size differs (${px.size})` : `${px.count} pixels differ on screen`);
    if (found.length) {
      const base = join(OUT, vname.replace(/ /g, '-'), String(i + 1).padStart(2, '0'));
      mkdirSync(dirname(base), { recursive: true });
      writeFileSync(base + '-reference.png', a.png);
      writeFileSync(base + '-candidate.png', b.png);
      writeFileSync(base + '-state.json', JSON.stringify({ step: a.name, reference: a.state, candidate: b.state }, null, 1));
      problems.push(`step ${i + 1} "${a.name}": ${found.join('; ')}`);
    }
  }
  if (problems.length) { failures++; console.log(`✗ ${vname}\n  ` + problems.join('\n  ')); }
  else console.log(`✓ ${vname}: ${A.length} checkpoints identical`);
}
console.log(`(${((Date.now() - t0) / 1000).toFixed(1)} s)`);
await browser.close();
rmSync(refDir, { recursive: true, force: true });
if (failures) { console.log(`\nDifferences saved in tests/out/.`); process.exit(1); }
console.log('\nNo differences.');
