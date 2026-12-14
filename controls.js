// Mikombo · controls: rendering, faders, knobs, the progress bar preview (scrub) and the nudge buttons.
// Classic scripts, not modules, so the app also runs from a local copy (file://).
// Loaded in this order by index.html: audio.js, controls.js, app.js; they share the top-level names.
'use strict';

// ---------- rendering ----------
// Centre feedback: white mark plus a short buzz when a control lands on its centre,
// because the finger hides the control itself.
let ready = false;
function markCentre(el, on) {
  const was = el.classList.contains('centre');
  el.classList.toggle('centre', on);
  if (ready && on && !was && navigator.vibrate) { try { navigator.vibrate([25, 60, 25]); } catch (e) {} }
}
const placeV = (fader, pos) => { fader.querySelector('.cap').style.top = ((1 - pos) * 100) + '%'; };
function renderPitch(d) {
  placeV(d.ui.pitch, (d.pitch + PITCH_RANGE) / (2 * PITCH_RANGE));
  const a = Math.abs(d.pitch) < 0.05 ? 0 : d.pitch;
  d.ui.pitchV.textContent = (a > 0 ? '+' : a < 0 ? '−' : '') + Math.abs(a).toFixed(1).replace('.', ',') + '%';
  d.ui.pitch.setAttribute('aria-valuenow', a.toFixed(1));
  d.ui.pitch.setAttribute('aria-valuetext', d.ui.pitchV.textContent);
  markCentre(d.ui.pitch, Math.abs(d.pitch) < 1e-6);
}
function renderVol(d) {
  placeV(d.ui.vol, d.vol);
  d.ui.vol.querySelector('.fill').style.height = (d.vol * 100) + '%';
  d.ui.volV.textContent = Math.round(d.vol * 100) + '%';
  d.ui.vol.setAttribute('aria-valuenow', Math.round(d.vol * 100));
}
const KNOB_TRACK = 'conic-gradient(from -135deg, var(--edge) 0deg 270deg, transparent 270deg)';
function renderEq(d, i) {
  const k = d.ui.knobs[i], v = d.eq[i];
  const deg = v * 135;
  k.querySelector('.ind').style.transform = 'rotate(' + deg + 'deg)';
  let arc = 'none';
  if (deg > 0.5) arc = 'conic-gradient(from 0deg, var(--acc) 0deg ' + deg + 'deg, transparent ' + deg + 'deg)';
  else if (deg < -0.5) arc = 'conic-gradient(from ' + deg + 'deg, var(--acc) 0deg ' + (-deg) + 'deg, transparent ' + (-deg) + 'deg)';
  k.querySelector('.ring').style.backgroundImage = arc + ', ' + KNOB_TRACK;
  k.parentElement.classList.toggle('kill', v <= -0.98);
  markCentre(k, Math.abs(v) < 1e-6);
  k.setAttribute('aria-valuenow', eqDb(v).toFixed(0));
  k.setAttribute('aria-valuetext', v <= -0.98 ? 'cut' : eqDb(v).toFixed(0) + ' dB');
}
const xfEl = document.getElementById('xf');
function renderXf() {
  xfEl.querySelector('.cap').style.left = (xf * 100) + '%';
  xfEl.setAttribute('aria-valuenow', Math.round(xf * 100));
  markCentre(xfEl, Math.abs(xf - 0.5) < 1e-6);
}
function renderPlay(d) {
  const on = !d.el.paused && !d.el.ended;
  d.ui.play.classList.toggle('on', on);
  d.ui.play.setAttribute('aria-pressed', String(on));
}
const pflEl = document.getElementById('pfl');
function renderSplit() {
  pflEl.classList.toggle('on', split);
  pflEl.setAttribute('aria-pressed', String(split));
  pflEl.textContent = split ? 'SPLIT CUE ON · L room · R headphones' : 'SPLIT CUE OFF';
  decks.forEach((d) => {
    d.ui.cue.classList.toggle('off', !split);
    d.ui.cue.classList.toggle('on', split && d.cue);
    d.ui.cue.setAttribute('aria-pressed', String(split && d.cue));
  });
}

// arrow keys move a control by one step; no magnetic centre on the keyboard, so small steps can leave the centre
function arrows(el, o, step, round) {
  el.addEventListener('keydown', (e) => {
    let v = o.get();
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') v += step;
    else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') v -= step;
    else return;
    e.preventDefault();
    o.set(Math.round(clamp(v, o.min, o.max) * round) / round);
  });
}

// ---------- drag helper (relative movement, so nothing jumps) ----------
function drag(el, o) {
  let active = false, sx = 0, sy = 0, sv = 0;
  el.addEventListener('pointerdown', (e) => {
    active = true; el.setPointerCapture(e.pointerId);
    sx = e.clientX; sy = e.clientY; sv = o.get(); e.preventDefault();
  });
  el.addEventListener('pointermove', (e) => {
    if (!active) return;
    const delta = o.axis === 'x' ? e.clientX - sx : sy - e.clientY;
    let v = clamp(sv + delta / o.px() * (o.max - o.min), o.min, o.max);
    if (o.snap) v = o.snap(v);
    o.set(v);
  });
  const end = () => { active = false; };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  arrows(el, o, o.step, 1000);
}
const railH = (el) => el.querySelector('.rail').clientHeight || 200;

// EQ knobs turn like a real knob: the indicator follows the finger around the centre.
// Full travel is 270°, from fully cut (left) to full boost (right); it sticks briefly at the centre.
function rotary(el, o) {
  let active = false, last = 0, raw = 0;
  const angle = (e) => {
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    return { a: Math.atan2(dx, -dy) * 180 / Math.PI, dist: Math.hypot(dx, dy) };
  };
  const snap = (v) => (Math.abs(v) < 0.08 ? 0 : v);
  const notch = document.createElement('span');
  notch.className = 'notch';
  el.appendChild(notch);
  el.addEventListener('pointerdown', (e) => {
    active = true; el.setPointerCapture(e.pointerId); e.preventDefault();
    last = angle(e).a; raw = o.get();
  });
  el.addEventListener('pointermove', (e) => {
    if (!active) return;
    const p = angle(e);
    if (p.dist < 6) return;
    let d = p.a - last;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    last = p.a;
    raw = clamp(raw + d / 135, -1, 1);
    o.set(snap(raw));
  });
  const end = () => { active = false; };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  arrows(el, { min: -1, max: 1, get: o.get, set: o.set }, 0.05, 100);
}

// ---------- hear the track while dragging its bar ----------
// Moving finger: overlapping grains of 240 ms every 120 ms (triangular fades that add up to a steady level),
// so the music sounds continuous and recognisable as the position moves.
// Finger still for 150 ms: the track plays on normally from that point, so you hear where you are;
// it stops (with a short fade) as soon as the finger moves again or lifts.
// Everything goes through the deck's own EQ, volume, crossfader and cue, like the track itself.
const GRAIN = 0.24, HOP = 0.12, STILL_AFTER = 150, EDGE = 0.02; // s, s, ms, s
function previewOf(d) {
  if (d.previewBuf) return d.previewBuf;
  if (!d.previewRaw || !ctx) return null;
  const { data, sr } = d.previewRaw;
  const b = ctx.createBuffer(1, data.length, sr);
  b.copyToChannel(data, 0);
  d.previewBuf = b;
  return b;
}
function voice(d, pos) {
  const buf = previewOf(d);
  if (!buf || !d.nodes) return null;
  const src = ctx.createBufferSource(), g = ctx.createGain();
  src.buffer = buf;
  src.playbackRate.value = 1 + d.pitch / 100;
  src.connect(g); g.connect(d.nodes.sg);
  src.onended = () => { src.disconnect(); g.disconnect(); };
  return { src, g, at: clamp(pos, 0, Math.max(0, buf.duration - 0.05)) };
}
function playGrain(d, pos) {
  const v = voice(d, pos);
  if (!v) return;
  const t = ctx.currentTime + 0.005, half = GRAIN / 2;
  v.g.gain.setValueAtTime(0, t);
  v.g.gain.linearRampToValueAtTime(1, t + half);
  v.g.gain.linearRampToValueAtTime(0, t + GRAIN);
  v.src.start(t, v.at, GRAIN);
}
function startHold(d, pos) {
  const v = voice(d, pos);
  if (!v) return null;
  const t = ctx.currentTime + 0.005;
  v.g.gain.setValueAtTime(0, t);
  v.g.gain.linearRampToValueAtTime(1, t + EDGE);
  v.src.start(t, v.at);
  return v;
}
function endHold(v) {
  if (!v) return;
  const t = ctx.currentTime;
  v.g.gain.cancelScheduledValues(t);
  v.g.gain.setValueAtTime(v.g.gain.value, t);
  v.g.gain.linearRampToValueAtTime(0, t + EDGE);
  try { v.src.stop(t + EDGE + 0.01); } catch (e) {}
}
function startScrub(d) {
  ensureCtx();
  if (!previewOf(d) || !d.nodes) return false;
  d.nodes.sg.gain.setValueAtTime(d.trim || 1, ctx.currentTime);
  if (!d.el.paused) smooth(d.nodes.f.gain, 0, 0.01); // the playing track steps aside while you search
  const s = d.scrub = { lastPos: -1, lastMove: performance.now(), hold: null, timer: 0 };
  s.timer = setInterval(() => {
    if (d.seekFrac === null || !isFinite(d.el.duration)) return;
    const pos = d.seekFrac * d.el.duration, now = performance.now();
    if (Math.abs(pos - s.lastPos) > 0.005) {
      if (s.hold) { endHold(s.hold); s.hold = null; }
      playGrain(d, pos);
      s.lastPos = pos; s.lastMove = now;
    } else if (!s.hold && now - s.lastMove > STILL_AFTER) {
      s.hold = startHold(d, pos);
    }
  }, HOP * 1000);
  return true;
}
function stopScrub(d, applied) {
  if (!d.scrub) return;
  clearInterval(d.scrub.timer);
  endHold(d.scrub.hold);
  d.scrub = null;
  // if the jump is not applied, bring the playing track back; seekDeck handles the fade when it is
  if (!applied && d.nodes && !d.el.paused) smooth(d.nodes.f.gain, 1, 0.01);
}

// hold-to-nudge buttons: the push grows from NUDGE_MIN to NUDGE_MAX over NUDGE_RAMP ms,
// and eases back to zero over NUDGE_RELEASE ms when you let go
function hold(btn, d, sign) {
  let on = false, t0 = 0, tOff = 0, fromBend = 0, raf = 0;
  const step = (now) => {
    if (on) {
      const k = Math.min(1, (now - t0) / NUDGE_RAMP);
      d.bend = sign * (NUDGE_MIN + (NUDGE_MAX - NUDGE_MIN) * k);
    } else {
      const k = Math.min(1, (now - tOff) / NUDGE_RELEASE);
      d.bend = fromBend * (1 - k);
      if (k >= 1) { d.bend = 0; applyPitch(d); raf = 0; return; }
    }
    applyPitch(d);
    raf = requestAnimationFrame(step);
  };
  const start = (e) => {
    if (e) e.preventDefault();
    if (on) return;
    on = true; t0 = performance.now(); btn.classList.add('held');
    if (!raf) raf = requestAnimationFrame(step);
  };
  const stop = () => {
    if (!on) return;
    on = false; tOff = performance.now(); fromBend = d.bend; btn.classList.remove('held');
    if (!raf) raf = requestAnimationFrame(step);
  };
  btn.addEventListener('pointerdown', (e) => { btn.setPointerCapture(e.pointerId); start(e); });
  btn.addEventListener('pointerup', stop);
  btn.addEventListener('pointercancel', stop);
  btn.addEventListener('lostpointercapture', stop);
  btn.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') start(e); });
  btn.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') stop(); });
  btn.addEventListener('blur', stop);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
}
