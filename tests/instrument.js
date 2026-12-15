// Injected into the page before the app runs. It only observes: it records the live audio graph
// (nodes created while the AudioContext is being built, their connections and the last value asked
// of each parameter) and the media elements, so two versions of the app can be compared from outside.
(() => {
  // dates are frozen, so times written by the app (error log) are the same in every run;
  // only new Date() and Date.now() change: timers, events and performance.now() are untouched
  const RealDate = Date, FIXED = new RealDate('2026-12-15T21:30:00Z').getTime();
  window.Date = class extends RealDate {
    constructor(...a) { if (a.length) super(...a); else super(FIXED); }
    static now() { return FIXED; }
  };

  const graph = { nodes: [], edges: [] };
  const index = new Map();
  const last = new WeakMap();
  let ctx = null, building = false;
  const media = [];

  const RealAudio = window.Audio;
  window.Audio = function (...args) { const el = new RealAudio(...args); media.push(el); return el; };
  window.Audio.prototype = RealAudio.prototype;

  const RealAC = window.AudioContext;
  class WatchedAC extends RealAC {
    constructor(...args) {
      super(...args);
      ctx = this; building = true;
      // the app builds its whole graph synchronously right after creating the context
      setTimeout(() => { building = false; });
    }
  }
  window.AudioContext = WatchedAC;
  window.webkitAudioContext = WatchedAC;

  const proto = BaseAudioContext.prototype;
  Object.getOwnPropertyNames(proto).filter((k) => /^create/.test(k)).forEach((k) => {
    const orig = proto[k];
    if (typeof orig !== 'function') return;
    proto[k] = function (...args) {
      const node = orig.apply(this, args);
      if (this === ctx && building && node instanceof AudioNode) { index.set(node, graph.nodes.length); graph.nodes.push(node); }
      return node;
    };
  });
  const connect = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (dest, out, inp) {
    const a = index.get(this), b = dest === (ctx && ctx.destination) ? 'out' : index.get(dest);
    if (a !== undefined && b !== undefined) graph.edges.push([a, b, out || 0, inp || 0].join(':'));
    return connect.apply(this, arguments);
  };
  const P = AudioParam.prototype;
  ['setValueAtTime', 'setTargetAtTime', 'linearRampToValueAtTime', 'exponentialRampToValueAtTime'].forEach((k) => {
    const orig = P[k];
    P[k] = function (v, ...rest) { last.set(this, v); return orig.call(this, v, ...rest); };
  });
  const desc = Object.getOwnPropertyDescriptor(P, 'value');
  Object.defineProperty(P, 'value', {
    get: desc.get,
    set(v) { last.set(this, v); desc.set.call(this, v); },
    configurable: true
  });

  const r = (v) => (typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v);
  const PARAMS = ['gain', 'frequency', 'Q', 'detune', 'threshold', 'knee', 'ratio', 'attack', 'release'];
  window.__mikombo = {
    audio() {
      if (!ctx) return null;
      return {
        nodes: graph.nodes.map((n) => {
          const o = { type: n.constructor.name, ch: n.channelCount + '/' + n.channelCountMode + '/' + n.channelInterpretation };
          if (n.type) o.kind = n.type;
          PARAMS.forEach((p) => { if (n[p] instanceof AudioParam) o[p] = r(last.has(n[p]) ? last.get(n[p]) : n[p].value); });
          return o;
        }),
        edges: [...graph.edges].sort()
      };
    },
    media(withTime) {
      return media.map((el) => ({
        paused: el.paused, loop: el.loop, hasSrc: !!el.src,
        rate: r(el.playbackRate), defaultRate: r(el.defaultPlaybackRate),
        time: withTime ? Math.round(el.currentTime * 100) / 100 : undefined
      }));
    }
  };
})();
