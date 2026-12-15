// Mikombo · app: wiring of each deck, SPLIT CUE, crossfader, screen wake, robustness, progress loop, demo beats.
// Classic scripts, not modules, so the app also runs from a local copy (file://).
// Loaded in this order by index.html: audio.js, controls.js, app.js; they share the top-level names.
'use strict';

decks.forEach((d) => {
  const u = d.ui;
  u.pitch.setAttribute('aria-valuemin', -PITCH_RANGE); u.pitch.setAttribute('aria-valuemax', PITCH_RANGE);
  drag(u.pitch, {
    min: -PITCH_RANGE, max: PITCH_RANGE, step: 0.1, px: () => railH(u.pitch),
    get: () => d.pitch, snap: (v) => (Math.abs(v) < 0.1 ? 0 : v),
    set: (v) => { d.pitch = v; applyPitch(d); renderPitch(d); }
  });
  hold(u.nm, d, -1);
  hold(u.np, d, 1);
  u.vol.setAttribute('aria-valuemin', 0); u.vol.setAttribute('aria-valuemax', 100);
  drag(u.vol, {
    min: 0, max: 1, step: 0.02, px: () => railH(u.vol),
    get: () => d.vol, set: (v) => { d.vol = v; applyVol(d); renderVol(d); }
  });
  u.knobs.forEach((k, i) => {
    k.setAttribute('aria-valuemin', KILL_DB); k.setAttribute('aria-valuemax', BOOST_DB);
    rotary(k, {
      get: () => d.eq[i],
      set: (v) => { d.eq[i] = v; applyEq(d, i); renderEq(d, i); }
    });
  });

  // progress bar: touch to choose a point, the jump happens when you lift the finger.
  // While dragging, moving the finger away from the bar (up or down) slows the drag for fine positioning.
  let seeking = false, lastX = 0;
  const fracAt = (e) => { const r = u.bar.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1); };
  const speedAt = (e) => {
    const r = u.bar.getBoundingClientRect();
    const dy = Math.abs(e.clientY - (r.top + r.height / 2));
    return dy < FINE_NEAR ? 1 : dy < FINE_FAR ? 0.25 : 0.1;
  };
  const showScrub = (e, speed) => {
    const dur = d.el.duration;
    scrubTip.textContent = fmtTenths(d.seekFrac * dur) + (speed < 1 ? (speed === 0.25 ? ' \u00b7 FINE \u00d7\u00bc' : ' \u00b7 FINE \u00d71/10') : '');
    scrubTip.hidden = false;
    const w = scrubTip.offsetWidth;
    scrubTip.style.left = clamp(e.clientX - w / 2, 8, window.innerWidth - w - 8) + 'px';
    scrubTip.style.top = Math.max(8, e.clientY - 72) + 'px';
    scrubTip.classList.toggle('fine', speed < 1);
  };
  u.bar.addEventListener('pointerdown', (e) => {
    if (!(d.el.duration > 0)) return;
    seeking = true; u.bar.setPointerCapture(e.pointerId); u.bar.classList.add('seeking');
    d.seekFrac = fracAt(e); lastX = e.clientX;
    showScrub(e, 1);
    startScrub(d);
  });
  u.bar.addEventListener('pointermove', (e) => {
    if (!seeking) return;
    const speed = speedAt(e);
    const w = u.bar.getBoundingClientRect().width || 1;
    d.seekFrac = clamp(d.seekFrac + ((e.clientX - lastX) / w) * speed, 0, 1);
    lastX = e.clientX;
    showScrub(e, speed);
  });
  const finish = (apply) => {
    if (!seeking) return;
    seeking = false; u.bar.classList.remove('seeking'); scrubTip.hidden = true;
    const doJump = apply && d.seekFrac !== null && isFinite(d.el.duration);
    stopScrub(d, doJump);
    if (doJump) seekDeck(d, d.seekFrac * d.el.duration);
    d.seekFrac = null;
  };
  u.bar.addEventListener('pointerup', () => finish(true));
  u.bar.addEventListener('pointercancel', () => finish(false));
  u.bar.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    seekDeck(d, Math.max(0, d.el.currentTime + (e.key === 'ArrowRight' ? 5 : -5)));
  });

  // load a track
  u.load.addEventListener('click', () => { ensureCtx(); u.file.click(); });
  u.file.addEventListener('change', () => {
    const f = u.file.files && u.file.files[0];
    u.file.value = '';
    if (!f) return;
    if (!d.el.paused) { d.userPause = true; d.el.pause(); }
    if (d.url) URL.revokeObjectURL(d.url);
    d.url = URL.createObjectURL(f);
    d.el.loop = false;
    d.el.src = d.url;
    d.el.load();
    applyPitch(d);
    const base = f.name.replace(/\.[^.]+$/, '');
    const parts = base.split(' - ');
    if (parts.length > 1) { u.artist.textContent = parts[0].trim(); u.title.textContent = parts.slice(1).join(' - ').trim(); }
    else { u.title.textContent = base; u.artist.textContent = 'Unknown artist'; }
    d.fileName = f.name;
    d.fileInfo = f.name + ' (' + (f.type || 'unknown type') + ', ' + Math.round(f.size / 1024) + ' KB)';
    // jump over leading silence once it is found; only while still inside that silence
    // then measure loudness and set the hidden level trim
    d.startAt = 0;
    d.trim = 1; applyTrim(d);
    d.previewRaw = null; d.previewBuf = null;
    const id = (d.loadId = (d.loadId || 0) + 1);
    findStart(f).then((t) => {
      if (id !== d.loadId) return;
      if (t > 0) {
        d.startAt = t;
        const jump = () => { if (id === d.loadId && d.el.currentTime < t) d.el.currentTime = t; };
        if (d.el.readyState >= 1) jump(); else d.el.addEventListener('loadedmetadata', jump, { once: true });
      }
      return measureTrim(f);
    }).then((r) => {
      if (id !== d.loadId || !r) return;
      d.previewRaw = r.preview;
      const g = r.gain;
      if (!(g > 0)) return;
      d.trim = g; applyTrim(d);
      u.bar.dataset.trimDb = (20 * Math.log10(g)).toFixed(1);
    });
  });
  d.el.addEventListener('error', () => {
    if (!d.el.src) return;
    u.title.textContent = 'This file can\'t play in this browser';
    u.artist.textContent = d.fileName || 'Try another format (MP3, M4A, OGG)';
    errorLog.add('file', 'Deck ' + d.id.toUpperCase() + " can't play " + (d.fileInfo || 'the file'));
  });

  // play / pause
  u.play.addEventListener('click', async () => {
    ensureCtx();
    if (!d.el.src) { u.file.click(); return; }
    if (d.el.paused) {
      if (d.el.ended && d.startAt) d.el.currentTime = d.startAt;
      d.tryAt = performance.now();
      try { await d.el.play(); }
      catch (err) { notice.show('pause-' + d.id, BUSY); }
    } else {
      d.userPause = true; d.el.pause();
    }
  });
  ['play', 'pause', 'ended'].forEach((ev) => d.el.addEventListener(ev, () => { renderPlay(d); updateWake(); }));
  // a pause nobody asked for (a call, a cable pulled out, another app) gets a visible message.
  // Android keeps the sound for itself while a call rings or lasts, and usually gives it back
  // (and resumes the music) when the call ends; if PLAY is refused meanwhile, say why.
  d.el.addEventListener('pause', () => {
    const mine = d.userPause;
    d.userPause = false;
    if (mine) return;
    const refused = performance.now() - (d.tryAt || 0) < 1500;
    setTimeout(() => {
      if (d.el.paused && !d.el.ended && d.el.src) notice.show('pause-' + d.id, refused ? BUSY : 'DECK ' + d.id.toUpperCase() + ' PAUSED BY THE PHONE');
    }, 60);
  });
  d.el.addEventListener('play', () => { d.userPause = false; notice.clear('pause-' + d.id); });

  // cue (pre-listen in the headphones)
  // CUE only works with pre-escuta on, so a stray tap can never change what the room hears.
  u.cue.addEventListener('click', () => {
    ensureCtx();
    if (!split) { askForSplit(); return; }
    d.cue = !d.cue;
    applyCue(d);
    renderSplit();
  });

  renderPitch(d); renderVol(d); d.eq.forEach((_, i) => renderEq(d, i)); renderPlay(d);
});

let flashTimer = null;
function askForSplit() {
  clearTimeout(flashTimer);
  pflEl.classList.remove('flash');
  void pflEl.offsetWidth;
  pflEl.classList.add('flash');
  pflEl.textContent = 'TURN ON SPLIT CUE FIRST';
  flashTimer = setTimeout(() => { flashTimer = null; pflEl.classList.remove('flash'); renderSplit(); }, 2200);
}
function setSplit(on) {
  if (flashTimer) { clearTimeout(flashTimer); flashTimer = null; pflEl.classList.remove('flash'); }
  split = on;
  try { localStorage.setItem('mesa-preescuta', on ? '1' : '0'); } catch (e) {}
  applyRouting();
  renderSplit();
}
pflEl.addEventListener('click', () => { ensureCtx(); setSplit(!split); });
try { split = localStorage.getItem('mesa-preescuta') === '1'; } catch (e) { split = false; }
renderSplit();

xfEl.setAttribute('aria-valuemin', 0); xfEl.setAttribute('aria-valuemax', 100);
drag(xfEl, {
  axis: 'x', min: 0, max: 1, step: 0.02, px: () => xfEl.querySelector('.rail').clientWidth || 300,
  get: () => xf, snap: (v) => (Math.abs(v - 0.5) < 0.05 ? 0.5 : v),
  set: (v) => { xf = v; applyXf(); renderXf(); }
});
renderXf();
ready = true;

// ---------- keep the screen on while something plays ----------
async function updateWake() {
  const playing = decks.some((d) => !d.el.paused);
  try {
    if (playing && !wake && navigator.wakeLock) {
      wake = await navigator.wakeLock.request('screen');
      wake.addEventListener('release', () => { wake = null; });
    } else if (!playing && wake) {
      await wake.release(); wake = null;
    }
  } catch (e) { wake = null; }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  updateWake();
  if (ctx && ctx.state !== 'running' && decks.some((d) => !d.el.paused)) ctx.resume().catch(() => {});
});

// ---------- robustness ----------
// any touch restarts a sound engine the phone stopped
document.addEventListener('pointerdown', () => {
  if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
}, true);
// long-press menus never pop up over the controls
document.addEventListener('contextmenu', (e) => e.preventDefault());
// closing, reloading or swiping back while music plays asks first (where the browser allows it)
window.addEventListener('beforeunload', (e) => {
  if (decks.some((d) => !d.el.paused)) { e.preventDefault(); e.returnValue = ''; }
});
// headset and Bluetooth buttons do nothing, so a bumped earbud never stops the room
if ('mediaSession' in navigator) {
  ['play', 'pause', 'stop', 'previoustrack', 'nexttrack', 'seekbackward', 'seekforward'].forEach((a) => {
    try { navigator.mediaSession.setActionHandler(a, () => {}); } catch (e) {}
  });
}
// iPhone: play even with the ring/silent switch on silent (Safari 16.4+)
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
// low battery warning at 15 % or less while unplugged
if (navigator.getBattery) {
  navigator.getBattery().then((b) => {
    const upd = () => {
      if (b.level <= 0.15 && !b.charging) notice.show('battery', 'BATTERY ' + Math.round(b.level * 100) + '% · PLUG IN');
      else notice.clear('battery');
    };
    b.addEventListener('levelchange', upd);
    b.addEventListener('chargingchange', upd);
    upd();
  }).catch(() => {});
}

// ---------- progress loop ----------
function tick() {
  decks.forEach((d) => {
    const dur = d.el.duration;
    const ok = isFinite(dur) && dur > 0;
    const t = d.seekFrac !== null && ok ? d.seekFrac * dur : (d.el.currentTime || 0);
    const pct = (ok ? clamp(t / dur, 0, 1) : 0) * 100 + '%';
    d.ui.fill.style.width = pct;
    d.ui.dot.style.left = pct;
    const s = fmt(t) + '|' + fmt(ok ? dur - t : 0);
    if (s !== d.last) {
      d.last = s;
      const p = s.split('|');
      d.ui.el.textContent = p[0];
      d.ui.rem.textContent = '−' + p[1];
      d.ui.bar.setAttribute('aria-valuetext', p[0]);
    }
    // end warning, only while a real track plays (the looping demo never ends)
    const left = ok ? dur - t : Infinity;
    const ending = ok && !d.el.paused && !d.el.ended && !d.el.loop && left <= 30;
    const final = ending && left <= 15;
    const prog = d.ui.prog;
    if (prog.classList.contains('ending') !== ending) prog.classList.toggle('ending', ending);
    if (prog.classList.contains('final') !== final) prog.classList.toggle('final', final);
  });
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// ---------- example beats, generated here so the desk works before you load anything ----------
function toWav(buf) {
  const ch = buf.getChannelData(0), n = ch.length, sr = buf.sampleRate;
  const ab = new ArrayBuffer(44 + n * 2), v = new DataView(ab);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  w(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0, o = 44; i < n; i++, o += 2) {
    const s = clamp(ch[i], -1, 1);
    v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([ab], { type: 'audio/wav' });
}
async function makeBeat(bpm, bassHz, chord) {
  const sr = 44100, beats = 64, beat = 60 / bpm, len = Math.round(beats * beat * sr);
  const oc = new OAC(1, len, sr);
  const out = oc.createGain(); out.gain.value = 0.55; out.connect(oc.destination);
  const noise = oc.createBuffer(1, Math.floor(sr * 0.1), sr);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  for (let b = 0; b < beats; b++) {
    const t = b * beat, off = t + beat / 2;
    const k = oc.createOscillator(), kg = oc.createGain();
    k.frequency.setValueAtTime(140, t); k.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    kg.gain.setValueAtTime(0.9, t); kg.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    k.connect(kg); kg.connect(out); k.start(t); k.stop(t + 0.42);
    const bo = oc.createOscillator(), lp = oc.createBiquadFilter(), bg = oc.createGain();
    bo.type = 'sawtooth'; bo.frequency.value = bassHz; lp.type = 'lowpass'; lp.frequency.value = 280;
    bg.gain.setValueAtTime(0.0001, off); bg.gain.exponentialRampToValueAtTime(0.35, off + 0.01);
    bg.gain.exponentialRampToValueAtTime(0.001, off + beat * 0.45);
    bo.connect(lp); lp.connect(bg); bg.connect(out); bo.start(off); bo.stop(off + beat * 0.5);
    const h = oc.createBufferSource(), hp = oc.createBiquadFilter(), hg = oc.createGain();
    h.buffer = noise; hp.type = 'highpass'; hp.frequency.value = 7000;
    hg.gain.setValueAtTime(0.22, off); hg.gain.exponentialRampToValueAtTime(0.001, off + 0.06);
    h.connect(hp); hp.connect(hg); hg.connect(out); h.start(off); h.stop(off + 0.08);
    if (b % 2 === 1) {
      chord.forEach((hz) => {
        const c = oc.createOscillator(), cg = oc.createGain();
        c.type = 'triangle'; c.frequency.value = hz;
        cg.gain.setValueAtTime(0.0001, t); cg.gain.exponentialRampToValueAtTime(0.07, t + 0.01);
        cg.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        c.connect(cg); cg.connect(out); c.start(t); c.stop(t + 0.32);
      });
    }
  }
  const buf = await oc.startRendering();
  return { url: URL.createObjectURL(toWav(buf)), preview: { data: buf.getChannelData(0), sr: buf.sampleRate } };
}
const examples = [
  { bpm: 120, bass: 55, chord: [220, 261.63, 329.63] },
  { bpm: 124, bass: 49, chord: [196, 246.94, 293.66] }
];
decks.forEach(async (d, i) => {
  const ex = examples[i];
  try {
    const beat = await makeBeat(ex.bpm, ex.bass, ex.chord);
    if (d.url) return;
    const url = beat.url;
    d.url = url;
    d.previewRaw = beat.preview;
    d.el.loop = true;
    d.el.src = url;
    applyPitch(d);
    d.ui.title.textContent = 'Demo beat · ' + ex.bpm + ' BPM';
    d.ui.artist.textContent = 'Made by the app. Load your own track to replace it.';
  } catch (e) {
    d.ui.title.textContent = 'No track';
    d.ui.artist.textContent = 'Tap LOAD to choose one';
  }
});
