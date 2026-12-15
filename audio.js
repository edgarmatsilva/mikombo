// Mikombo · audio: constants, the two decks, notices, the sound graph, silence skip and level matching.
// Classic scripts, not modules, so the app also runs from a local copy (file://).
// Loaded in this order by index.html: audio.js, controls.js, app.js; they share the top-level names.
'use strict';

const PITCH_RANGE = 8;     // ±8 %
// nudge: starts gentle and grows while held, so taps make small corrections and holds make big ones
const NUDGE_MIN = 1, NUDGE_MAX = 8, NUDGE_RAMP = 1000, NUDGE_RELEASE = 150; // %, %, ms, ms
const KILL_DB = -40, BOOST_DB = 10;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const AC = window.AudioContext || window.webkitAudioContext;
const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
const FINE_NEAR = 48, FINE_FAR = 120; // px from the bar: normal speed, then ¼, then ⅒
const fmtTenths = (t) => {
  t = Math.max(0, t || 0);
  const m = Math.floor(t / 60), sec = t - m * 60;
  return m + ':' + (sec < 10 ? '0' : '') + sec.toFixed(1);
};
const scrubTip = document.getElementById('scrub');
const fmt = (s) => {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60), r = Math.floor(s % 60);
  return m + ':' + String(r).padStart(2, '0');
};

let ctx = null, normalOut = null, splitOut = null;
let xf = 0.5, split = false, wake = null;

function makeDeck(id) {
  const $ = (s) => document.getElementById(s + '-' + id);
  const el = new Audio();
  el.preload = 'auto';
  ['preservesPitch', 'mozPreservesPitch', 'webkitPreservesPitch'].forEach((k) => { try { el[k] = false; } catch (e) {} });
  const bar = $('bar');
  return {
    id, el, url: null, pitch: 0, bend: 0, vol: 0.85, eq: [0, 0, 0], cue: false, nodes: null, seekFrac: null, last: '',
    ui: {
      load: $('load'), file: $('file'), title: $('title'), artist: $('artist'),
      bar, prog: bar.parentElement, fill: bar.querySelector('.fill'), dot: bar.querySelector('.dot'),
      el: $('el'), rem: $('rem'), play: $('play'), cue: $('cue'),
      pitch: $('pitch'), pitchV: $('pitchv'), vol: $('vol'), volV: $('volv'),
      nm: $('nm'), np: $('np'),
      knobs: [$('lo'), $('mi'), $('hi')]
    }
  };
}
const decks = [makeDeck('a'), makeDeck('b')];

const BUSY = 'THE PHONE IS USING THE SOUND · TRY AFTER THE CALL';
// messages from the phone; the newest active one is shown, each clears itself when solved
const notice = (() => {
  const el = document.getElementById('notice'), active = new Map();
  const render = () => {
    const last = [...active.values()].pop();
    el.hidden = !last;
    if (last) el.textContent = last;
  };
  return {
    show: (key, text) => { active.delete(key); active.set(key, text); render(); errorLog.add('notice', text); },
    clear: (key) => { if (active.delete(key)) render(); }
  };
})();

// ---------- audio graph ----------
// deck: source → level trim → fade → low → mid → high ┬→ volume → crossfader → master → limiter → speakers
//                                         └→ cue (pre-fader) → cue bus
// pre-escuta on: limiter → mono → left channel, cue bus → mono → right channel
function ensureCtx() {
  if (!ctx) {
    ctx = new AC();
    // the phone can stop the sound engine (a call, another app); say so, and restart on the next touch
    ctx.addEventListener('statechange', () => {
      if (ctx.state === 'running') notice.clear('audio');
      else if (decks.some((d) => !d.el.paused)) notice.show('audio', 'SOUND WAS INTERRUPTED · TAP ANYWHERE');
    });
    const makeLimiter = (db) => {
      const c = ctx.createDynamicsCompressor();
      c.threshold.value = db; c.knee.value = 0; c.ratio.value = 20; c.attack.value = 0.002; c.release.value = 0.15;
      return c;
    };
    const masterBus = ctx.createGain();
    const limiter = makeLimiter(-2);
    masterBus.connect(limiter);
    const mono = (g) => { g.channelCount = 1; g.channelCountMode = 'explicit'; g.channelInterpretation = 'speakers'; return g; };
    const monoMaster = mono(ctx.createGain());
    const cueBus = mono(ctx.createGain());
    cueBus.gain.value = 0.7;
    // the cue side gets its own limiter so two cued decks or an EQ boost never clip in the headphones
    const cueLimiter = makeLimiter(-3);
    const merger = ctx.createChannelMerger(2);
    limiter.connect(monoMaster);
    monoMaster.connect(merger, 0, 0);
    cueBus.connect(cueLimiter);
    cueLimiter.connect(merger, 0, 1);
    // both outputs stay connected; switching pre-escuta crossfades between them (no clicks)
    normalOut = ctx.createGain();
    splitOut = ctx.createGain();
    normalOut.gain.value = split ? 0 : 1;
    splitOut.gain.value = split ? 1 : 0;
    limiter.connect(normalOut); normalOut.connect(ctx.destination);
    merger.connect(splitOut); splitOut.connect(ctx.destination);
    decks.forEach((d) => {
      const src = ctx.createMediaElementSource(d.el);
      const tr = ctx.createGain();
      tr.gain.value = d.trim || 1;
      const f = ctx.createGain();
      const lo = ctx.createBiquadFilter(); lo.type = 'lowshelf'; lo.frequency.value = 250;
      const mi = ctx.createBiquadFilter(); mi.type = 'peaking'; mi.frequency.value = 1000; mi.Q.value = 0.8;
      const hi = ctx.createBiquadFilter(); hi.type = 'highshelf'; hi.frequency.value = 3500;
      const g = ctx.createGain(), x = ctx.createGain(), cg = ctx.createGain();
      const sg = ctx.createGain(); sg.connect(lo); // scrub preview grains enter here, before the EQ
      src.connect(tr); tr.connect(f); f.connect(lo); lo.connect(mi); mi.connect(hi);
      hi.connect(g); g.connect(x); x.connect(masterBus);
      hi.connect(cg); cg.connect(cueBus);
      d.nodes = { tr, f, sg, eq: [lo, mi, hi], g, x, cg };
      d.eq.forEach((_, i) => applyEq(d, i));
      applyVol(d); applyCue(d);
    });
    applyXf();
  }
  if (ctx.state === 'suspended') ctx.resume();
}
const smooth = (param, v, tc) => { param.setTargetAtTime(v, ctx.currentTime, tc || 0.012); };
const eqDb = (k) => (k < 0 ? k * -KILL_DB : k * BOOST_DB);
function applyEq(d, i) { if (d.nodes) smooth(d.nodes.eq[i].gain, eqDb(d.eq[i])); }
function applyVol(d) { if (d.nodes) smooth(d.nodes.g.gain, d.vol * d.vol); }
function applyCue(d) { if (d.nodes) smooth(d.nodes.cg.gain, d.cue ? 1 : 0, 0.03); }
// a new trim glides in slowly if the track is already playing, so the level never jumps
function applyTrim(d) {
  if (!d.nodes) return;
  const g = d.nodes.tr.gain;
  g.cancelScheduledValues(ctx.currentTime);
  if (d.el.paused) g.setValueAtTime(d.trim, ctx.currentTime);
  else smooth(g, d.trim, 0.5);
}
function applyXf() {
  if (!ctx) return;
  smooth(decks[0].nodes.x.gain, Math.cos(xf * Math.PI / 2));
  smooth(decks[1].nodes.x.gain, Math.sin(xf * Math.PI / 2));
}
function applyRouting() {
  if (!ctx) return;
  smooth(normalOut.gain, split ? 0 : 1, 0.03);
  smooth(splitOut.gain, split ? 1 : 0, 0.03);
}
function applyPitch(d) {
  const rate = 1 + (d.pitch + d.bend) / 100;
  d.el.defaultPlaybackRate = 1 + d.pitch / 100;
  d.el.playbackRate = rate;
}
// Jump inside the track with a tiny fade so the jump does not click.
function seekDeck(d, time) {
  if (!d.nodes || d.el.paused) { d.el.currentTime = time; return; }
  const g = d.nodes.f.gain;
  g.cancelScheduledValues(ctx.currentTime);
  smooth(g, 0, 0.004);
  setTimeout(() => {
    let done = false;
    const back = () => { if (done) return; done = true; d.el.removeEventListener('seeked', back); smooth(g, 1, 0.01); };
    d.el.addEventListener('seeked', back);
    setTimeout(back, 300);
    d.el.currentTime = time;
  }, 25);
}

// ---------- skip silence at the start of a track ----------
// Decodes only the first part of the file (the whole file if that is not enough, up to 40 MB)
// and finds the first moment above about −50 dB. Silence shorter than 0.3 s is left alone,
// and playback starts 50 ms before the first sound so the attack is never cut.
const SILENCE = 0.003, MIN_SKIP = 0.3, PREROLL = 0.05;
async function findStart(file) {
  if (!OAC) return 0;
  const decode = async (blob) => new OAC(1, 1, 44100).decodeAudioData(await blob.arrayBuffer());
  let buf = null;
  try { buf = await decode(file.slice(0, 3 * 1024 * 1024)); } catch (e) {}
  if ((!buf || buf.duration < 5) && file.size <= 40 * 1024 * 1024) {
    try { buf = await decode(file); } catch (e) {}
  }
  if (!buf) return 0;
  const ch = [];
  for (let c = 0; c < buf.numberOfChannels; c++) ch.push(buf.getChannelData(c));
  for (let i = 0; i < buf.length; i++) {
    for (let c = 0; c < ch.length; c++) {
      if (Math.abs(ch[c][i]) > SILENCE) {
        const t = i / buf.sampleRate;
        return t >= MIN_SKIP ? Math.max(0, t - PREROLL) : 0;
      }
    }
  }
  return 0;
}

// ---------- level matching ----------
// Measures how loud each loaded track sounds (gated, K-weighted, the way broadcast loudness
// meters do it) and sets a hidden trim so every track arrives at about the same level.
// The volume faders stay the mixing gesture. Boosts never push the loudest peak above −1 dB.
const TARGET_LU = -12, MAX_BOOST_DB = 6, MAX_CUT_DB = -12, LEVEL_SR = 22050, LEVEL_MAX_MB = 40;
function rbj(type, f0, q, gainDb, fs) {
  const w = 2 * Math.PI * f0 / fs, cs = Math.cos(w), al = Math.sin(w) / (2 * q);
  let b0, b1, b2, a0, a1, a2;
  if (type === 'shelf') {
    const A = Math.pow(10, gainDb / 40), s = 2 * Math.sqrt(A) * al;
    b0 = A * ((A + 1) + (A - 1) * cs + s); b1 = -2 * A * ((A - 1) + (A + 1) * cs); b2 = A * ((A + 1) + (A - 1) * cs - s);
    a0 = (A + 1) - (A - 1) * cs + s; a1 = 2 * ((A - 1) - (A + 1) * cs); a2 = (A + 1) - (A - 1) * cs - s;
  } else {
    b0 = (1 + cs) / 2; b1 = -(1 + cs); b2 = (1 + cs) / 2; a0 = 1 + al; a1 = -2 * cs; a2 = 1 - al;
  }
  return [b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0];
}
async function measureTrim(file) {
  if (!OAC || file.size > LEVEL_MAX_MB * 1024 * 1024) return { gain: 1, preview: null };
  let buf;
  try { buf = await new OAC(1, 1, LEVEL_SR).decodeAudioData(await file.arrayBuffer()); } catch (e) { return { gain: 1, preview: null }; }
  const fs = buf.sampleRate, n = buf.length, hop = Math.round(fs * 0.1);
  // mono copy at 22 kHz, used only to hear the track while dragging its bar (~25 MB for 5 min)
  const mono = new Float32Array(n);
  const sh = rbj('shelf', 1681.97, 0.7071, 4, fs), hp = rbj('hp', 38.13, 0.5, 0, fs);
  const chans = [];
  for (let c = 0; c < Math.min(buf.numberOfChannels, 2); c++) {
    chans.push({ x: buf.getChannelData(c), s: new Float64Array(8) });
  }
  const segs = [];
  let seg = 0, cnt = 0, peak = 0;
  for (let i = 0; i < n; i++) {
    for (const ch of chans) {
      const v = ch.x[i], st = ch.s;
      const av = v < 0 ? -v : v;
      if (av > peak) peak = av;
      const y1 = sh[0] * v + sh[1] * st[0] + sh[2] * st[1] - sh[3] * st[2] - sh[4] * st[3];
      st[1] = st[0]; st[0] = v; st[3] = st[2]; st[2] = y1;
      const y2 = hp[0] * y1 + hp[1] * st[4] + hp[2] * st[5] - hp[3] * st[6] - hp[4] * st[7];
      st[5] = st[4]; st[4] = y1; st[7] = st[6]; st[6] = y2;
      seg += y2 * y2;
      mono[i] += v;
    }
    if (++cnt === hop) { segs.push(seg / hop); seg = 0; cnt = 0; }
    if ((i & 0x3ffff) === 0x3ffff) await new Promise((r) => setTimeout(r)); // keep the screen responsive
  }
  // 400 ms blocks, 75 % overlap; absolute gate −70, relative gate −10 below the gated mean
  const blocks = [];
  for (let j = 3; j < segs.length; j++) blocks.push((segs[j] + segs[j - 1] + segs[j - 2] + segs[j - 3]) / 4);
  const lu = (e) => -0.691 + 10 * Math.log10(e);
  const abs = blocks.filter((e) => e > 0 && lu(e) > -70);
  const nch = chans.length || 1;
  if (nch > 1) for (let i = 0; i < n; i++) mono[i] /= nch;
  const preview = { data: mono, sr: fs };
  if (!abs.length) return { gain: 1, preview };
  const rel = lu(abs.reduce((a, b) => a + b, 0) / abs.length) - 10;
  const kept = abs.filter((e) => lu(e) > rel);
  const loud = lu(kept.reduce((a, b) => a + b, 0) / kept.length);
  let db = clamp(TARGET_LU - loud, MAX_CUT_DB, MAX_BOOST_DB);
  if (db > 0 && peak > 0) db = Math.min(db, Math.max(0, 20 * Math.log10(0.89 / peak)));
  return { gain: Math.pow(10, db / 20), preview };
}
