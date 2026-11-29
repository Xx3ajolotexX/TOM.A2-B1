/* ==========================================================================
   util.js — Utilidades generales: fechas, azar, HTML seguro y audio.
   ========================================================================== */
window.U = (function () {
  const pad = n => String(n).padStart(2, '0');
  const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };

  /** Fecha de hoy (YYYY-MM-DD). El profesor puede simular otra fecha con ?fecha=AAAA-MM-DD
      o desde Ajustes → "Fecha de prueba", para revisar el calendario. */
  function today() {
    try {
      const q = new URLSearchParams(location.search).get('fecha');
      if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
      const f = localStorage.getItem('tomSaber_fecha');
      if (f && /^\d{4}-\d{2}-\d{2}$/.test(f)) return f;
    } catch (e) { /* sin acceso a localStorage */ }
    return fmt(new Date());
  }
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return fmt(d); };
  const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 864e5); // b - a
  const dow = s => parse(s).getDay(); // 0 domingo … 6 sábado
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const longDate = s => { const d = parse(s); return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`; };

  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }
  const sample = (a, n) => shuffle(a).slice(0, n);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const uniq = a => [...new Set(a)];

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LETTERS = 'ABCDEFGH';

  // ---------- Audio con speechSynthesis ----------
  let voice = null;
  function pickVoice() {
    try {
      const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
      voice = vs.find(v => /en[-_]US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
    } catch (e) { voice = null; }
  }
  try { if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } } catch (e) { /* nada */ }
  const hasVoice = () => !!(window.speechSynthesis && voice);
  function speak(text, rate) {
    try {
      if (!window.speechSynthesis) return;
      if (!voice) pickVoice();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/[—–]/g, ', '));
      u.lang = voice ? voice.lang : 'en-US';
      if (voice) u.voice = voice;
      u.rate = rate || 0.9;
      speechSynthesis.speak(u);
    } catch (e) { /* el audio es opcional */ }
  }

  /** Resalta una palabra dentro de una frase (sin distinguir mayúsculas). */
  function highlight(sentence, word) {
    const s = esc(sentence);
    if (!word) return s;
    const forms = String(word).split(/\s*\/\s*/).filter(Boolean).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const re = new RegExp(`\\b(${forms.join('|')})(s|es|ed|d|ing)?\\b`, 'gi');
    return s.replace(re, m => `<mark>${m}</mark>`);
  }

  return { today, addDays, diffDays, dow, longDate, shuffle, sample, pick, randInt, uniq, esc, LETTERS, speak, hasVoice, highlight, fmt, parse };
})();
