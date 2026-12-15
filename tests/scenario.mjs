// The gestures the comparison test plays on the desk, in order. Every `snap` is a checkpoint:
// the reference version and the candidate must look and behave the same at each one.
// Test audio is synthesized here (tones and silence), never copyrighted music.

const SR = 44100;
function wav(parts) {
  // parts: [{ seconds, db, hz }] ; db = null means silence
  const n = parts.reduce((a, p) => a + Math.round(p.seconds * SR), 0);
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVE', 8); buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(n * 2, 40);
  let o = 44, i0 = 0;
  for (const p of parts) {
    const len = Math.round(p.seconds * SR), amp = p.db === null ? 0 : Math.pow(10, p.db / 20);
    for (let i = 0; i < len; i++, o += 2) {
      const s = amp * Math.sin(2 * Math.PI * (p.hz || 440) * (i0 + i) / SR);
      buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s)) * 32767), o);
    }
    i0 += len;
  }
  return buf;
}
const FILES = {
  loud: { name: 'Test Signal - Loud Tone.wav', mimeType: 'audio/wav', buffer: wav([{ seconds: 8, db: -3, hz: 1000 }]) },
  quiet: { name: 'Test Signal - Quiet Tone After Silence.wav', mimeType: 'audio/wav', buffer: wav([{ seconds: 2, db: null }, { seconds: 7, db: -30, hz: 300 }]) },
  broken: { name: 'Broken File.mp3', mimeType: 'audio/mpeg', buffer: Buffer.from('this is not audio '.repeat(4000)) }
};

const centre = async (loc) => {
  await loc.scrollIntoViewIfNeeded();
  const b = await loc.boundingBox();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2, w: b.width, h: b.height };
};
async function drag(page, loc, dx, dy) {
  const c = await centre(loc);
  await page.mouse.move(c.x, c.y);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(c.x + dx * i / 8, c.y + dy * i / 8);
  await page.mouse.up();
}
async function turn(page, loc, fromDeg, toDeg) {
  const c = await centre(loc), r = Math.min(c.w, c.h) * 0.4;
  const at = (deg) => ({ x: c.x + r * Math.sin(deg * Math.PI / 180), y: c.y - r * Math.cos(deg * Math.PI / 180) });
  const s = at(fromDeg);
  await page.mouse.move(s.x, s.y);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) { const p = at(fromDeg + (toDeg - fromDeg) * i / 8); await page.mouse.move(p.x, p.y); }
  await page.mouse.up();
}
async function keys(page, sel, key, times) {
  await page.focus(sel);
  for (let i = 0; i < times; i++) await page.keyboard.press(key);
}
// load a file and wait until the level measurement has finished (the trim shows on the bar)
async function load(page, id, file) {
  const before = await page.getAttribute('#bar-' + id, 'data-trim-db');
  await page.setInputFiles('#file-' + id, file);
  await page.waitForFunction(([s, b]) => document.querySelector(s).dataset.trimDb !== (b === null ? undefined : b), ['#bar-' + id, before]);
  // and, for a playable file, until its length is on screen
  if (file.mimeType === 'audio/wav') await page.waitForFunction((i) => document.getElementById('rem-' + i).textContent !== '−0:00', id);
}
const waitText = (page, sel, re) => page.waitForFunction(([s, r]) => new RegExp(r).test(document.querySelector(s).textContent), [sel, re.source]);

let clipboardQueue = Promise.resolve();
function clipboardTurn(task) {
  const turn = clipboardQueue.then(task);
  clipboardQueue = turn.catch(() => {});
  return turn;
}

export async function scenario(page, snap) {
  await waitText(page, '#title-a', /Demo beat/);
  await waitText(page, '#title-b', /Demo beat/);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => ['a', 'b'].every((id) => document.getElementById('rem-' + id).textContent !== '−0:00'));
  await snap('start');

  await drag(page, page.locator('#pitch-a'), 0, -30);
  await keys(page, '#pitch-b', 'ArrowDown', 3);
  await snap('pitch: drag A, keyboard B');

  await drag(page, page.locator('#vol-a'), 0, 40);
  await keys(page, '#vol-b', 'ArrowDown', 5);
  await snap('volume: drag A, keyboard B');

  await turn(page, page.locator('#hi-a'), 0, 60);
  await turn(page, page.locator('#mi-a'), 0, -100);
  await keys(page, '#lo-b', 'ArrowLeft', 20);
  await keys(page, '#hi-b', 'ArrowRight', 4);
  await snap('EQ knobs: turn A, keyboard B (LOW B cut)');
  await turn(page, page.locator('#hi-a'), 0, -60);
  await snap('EQ knob back to the centre');

  await drag(page, page.locator('#xf'), -50, 0);
  await keys(page, '#xf', 'ArrowRight', 2);
  await snap('crossfader: drag and keyboard');
  await drag(page, page.locator('#xf'), 46, 0);
  await snap('crossfader: sticks at the centre');

  await page.click('#cue-a');
  await snap('CUE without SPLIT CUE: asks for it');
  await page.click('#pfl');
  await snap('SPLIT CUE on');
  await page.click('#cue-a');
  await page.click('#cue-b');
  await snap('CUE A and B on');
  await page.click('#cue-b');
  await snap('CUE B off');

  const np = await centre(page.locator('#np-a'));
  await page.mouse.move(np.x, np.y);
  await page.mouse.down();
  await page.waitForTimeout(300);
  await snap('nudge + held', { media: false });
  await page.mouse.up();
  await page.waitForTimeout(400);
  await snap('nudge released: back to the pitch');

  const bar = await centre(page.locator('#bar-b'));
  const x0 = bar.x - bar.w / 2;
  await page.mouse.move(x0 + bar.w * 0.2, bar.y);
  await page.mouse.down();
  await page.mouse.move(x0 + bar.w * 0.4, bar.y, { steps: 4 });
  await snap('bar B: dragging', { audio: false });
  await page.mouse.move(x0 + bar.w * 0.4, bar.y + 80, { steps: 4 });
  await page.mouse.move(x0 + bar.w * 0.4 + 60, bar.y + 80, { steps: 4 });
  await snap('bar B: fine ×¼', { audio: false });
  await page.mouse.move(x0 + bar.w * 0.4 + 60, bar.y + 150, { steps: 4 });
  await page.mouse.move(x0 + bar.w * 0.4 + 110, bar.y + 150, { steps: 4 });
  await snap('bar B: fine ×1/10', { audio: false });
  await page.mouse.up();
  await page.waitForTimeout(300);
  await snap('bar B: jumped on release');
  await keys(page, '#bar-a', 'ArrowRight', 1);
  await page.waitForTimeout(300);
  await snap('bar A: keyboard +5 s');

  await load(page, 'a', FILES.loud);
  await snap('loud file on A: level trimmed down');
  await load(page, 'b', FILES.broken);
  await waitText(page, '#title-b', /can't play/);
  await snap('broken file on B: clear message');
  await load(page, 'b', FILES.quiet);
  await page.waitForTimeout(200);
  await snap('quiet file after silence on B: level up, silence skipped');

  await page.click('#play-a');
  await page.waitForFunction(() => !document.querySelector('#play-a').getAttribute('aria-pressed').includes('false'));
  await page.waitForTimeout(300);
  await snap('PLAY A', { times: false });
  await page.click('#play-a');
  await page.waitForTimeout(200);
  await snap('PLAY A again: paused', { times: false });

  // ---------- error log (added 15/12/2026, request 6 of phase 2) ----------
  // The error comes from the test, from outside the app; the app has no trigger of its own.
  // Steps stay tolerant of a version without the log, so the reference can still run them.
  await page.evaluate(() => setTimeout(() => { throw new Error('Test error from outside the app'); }));
  await page.waitForTimeout(200);
  const covered = await page.evaluate(() => {
    const n = document.getElementById('log-note');
    if (!n || n.hidden) return 'no tappable notice';
    const r = n.getBoundingClientRect();
    const under = [...document.querySelectorAll('main button, main [role=slider]')].filter((c) => {
      const b = c.getBoundingClientRect();
      return b.width && !(b.right <= r.left || b.left >= r.right || b.bottom <= r.top || b.top >= r.bottom);
    }).map((c) => c.id);
    return under.length ? 'COVERS CONTROLS: ' + under.join(', ') : 'covers no control';
  });
  if (covered.startsWith('COVERS')) throw new Error('The tappable error notice ' + covered);
  await snap('error from outside: tappable notice, clear of the controls', { times: false, extra: covered });
  if (await page.isVisible('#log-note')) await page.click('#log-note');
  await snap('notice tapped: error log open', { times: false });
  // The 5 sizes and both versions run at once but share one system clipboard: COPY and reading it take turns.
  const copied = await clipboardTurn(async () => {
    if (await page.isVisible('#log-copy')) await page.click('#log-copy');
    await page.waitForTimeout(100);
    return page.evaluate(() => navigator.clipboard.readText().catch(() => 'nothing'));
  });
  await snap('COPY: the log is on the clipboard', { times: false, extra: copied });
  if (await page.isVisible('#log-close')) await page.click('#log-close');
  await snap('CLOSE: back to the desk', { times: false });
  await page.evaluate(() => { location.hash = '#log'; });
  await page.waitForTimeout(100);
  await snap('address with #log: error log open', { times: false });
}
