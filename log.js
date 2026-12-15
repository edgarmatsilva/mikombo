// Mikombo · error log: keeps the last problems on this device only (nothing is ever sent anywhere),
// shows a short tappable notice when the app itself fails, and a simple screen to read and copy them.
// The screen opens from that notice, or from the address with #log at the end.
// Loaded first, so errors while the other scripts start are caught too.
'use strict';

const errorLog = (() => {
  const KEY = 'mikombo-log', MAX = 50, MAX_TEXT = 300, NOTE_MS = 8000;
  let entries = [];
  try { entries = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { entries = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(entries)); } catch (e) {} };
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
    pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());

  function add(kind, text) {
    const t = String(text).slice(0, MAX_TEXT);
    const last = entries[entries.length - 1];
    if (last && last.kind === kind && last.text === t) { last.n = (last.n || 1) + 1; last.t = stamp(new Date()); }
    else entries.push({ t: stamp(new Date()), kind, text: t });
    if (entries.length > MAX) entries = entries.slice(-MAX);
    save();
    if (!view.hidden) render();
  }

  // Chrome and its relatives hide the phone in the user agent ("Android 10; K" on every phone);
  // they give the real model and Android version when asked. Firefox and iPhone keep the user agent only.
  let device = null;
  if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion', 'fullVersionList']).then((v) => {
      const brands = (v.fullVersionList || []).filter((b) => !/not.?a.?brand/i.test(b.brand)).map((b) => b.brand + ' ' + b.version);
      device = { model: v.model || 'unknown model', os: (v.platform + ' ' + (v.platformVersion || '').split('.')[0]).trim(), brands: brands.join(', ') };
    }).catch(() => {});
  }

  function report() {
    const standalone = window.matchMedia && matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
    const head = [
      'Mikombo error log · ' + location.host + (standalone ? ' · installed' : ' · in the browser'),
      ...(device ? ['Device: ' + device.model + ' · ' + device.os, 'Browser: ' + device.brands] : []),
      'User agent: ' + navigator.userAgent,
      'Screen: ' + innerWidth + '×' + innerHeight + ' @' + (window.devicePixelRatio || 1),
      ''
    ];
    const lines = entries.length
      ? entries.map((e) => e.t + ' · ' + e.kind + ' · ' + e.text + (e.n > 1 ? ' (×' + e.n + ')' : ''))
      : ['No problems recorded.'];
    return head.concat(lines).join('\n');
  }

  // ---------- the screen ----------
  const view = document.getElementById('log');
  const textEl = document.getElementById('log-text');
  const copyBtn = document.getElementById('log-copy');
  const render = () => { textEl.textContent = report(); };
  function open() { render(); view.hidden = false; hideNote(); copyBtn.focus(); }
  function close() {
    view.hidden = true;
    if (location.hash === '#log') history.replaceState(null, '', location.pathname + location.search);
  }
  copyBtn.addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(report()); ok = true; } catch (e) {}
    if (!ok) { const r = document.createRange(); r.selectNodeContents(textEl); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    copyBtn.textContent = ok ? 'COPIED' : 'SELECTED · COPY IT';
    setTimeout(() => { copyBtn.textContent = 'COPY'; }, 2000);
  });
  document.getElementById('log-close').addEventListener('click', close);
  const fromAddress = () => { if (location.hash === '#log') open(); };
  window.addEventListener('hashchange', fromAddress);
  fromAddress();

  // ---------- the tappable notice ----------
  // Same place as the phone's messages, but it must never sit on a control: if it would,
  // it moves to the right of the controls it would cover.
  const note = document.getElementById('log-note');
  let noteTimer = 0;
  function place() {
    note.style.left = ''; note.style.transform = '';
    const r = note.getBoundingClientRect();
    const under = [...document.querySelectorAll('main button, main [role=slider]')]
      .map((c) => c.getBoundingClientRect())
      .filter((c) => c.width && !(c.right <= r.left || c.left >= r.right || c.bottom <= r.top || c.top >= r.bottom));
    if (under.length) { note.style.left = (Math.max(...under.map((c) => c.right)) + 8) + 'px'; note.style.transform = 'none'; }
  }
  function hideNote() { clearTimeout(noteTimer); note.hidden = true; }
  function showNote() {
    note.hidden = false;
    place();
    clearTimeout(noteTimer);
    noteTimer = setTimeout(hideNote, NOTE_MS);
  }
  note.addEventListener('click', open);

  // ---------- what gets recorded ----------
  window.addEventListener('error', (e) => {
    if (!e.message) return;
    const where = e.filename ? ' (' + e.filename.split('/').pop() + ':' + e.lineno + ')' : '';
    add('error', e.message + where);
    showNote();
  });
  window.addEventListener('unhandledrejection', (e) => {
    const r = e.reason;
    add('error', 'Unhandled: ' + (r && r.message ? r.message : String(r)));
    showNote();
  });

  return { add, open };
})();
