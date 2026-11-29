/* ==========================================================================
   lexicon.js — Índice de palabras, estados y cobertura léxica de un texto.
   Es la pieza que hace cumplir la regla central del plan:
   "ninguna palabra aparece en una pregunta hasta que se haya enseñado".

   Estados de una palabra (según su registro en srs.js):
     bloqueada  → no se ha enseñado (no puede aparecer sin glosa)
     ensenada   → caja 0 (vio la tarjeta)
     conocida   → caja 1+ (cuenta para la cobertura de un texto)
     habilitada → caja 2+ sin verificación pendiente (puede ser opción o palabra evaluada)
     dominada   → verde
   ========================================================================== */
window.LX = (function () {
  let byId = {};          // id → entrada
  let single = {};        // forma → [ids]
  let phrases = {};       // "pencil case" → [ids]
  let maxPhrase = 1;

  const norm = s => String(s).toLowerCase().replace(/[’`]/g, "'").trim();

  /** Formas regulares de una palabra (plural, -ed, -ing, 3.ª persona). */
  function inflect(w) {
    const f = [w];
    if (/[^aeiou]y$/.test(w)) { f.push(w.slice(0, -1) + 'ies', w.slice(0, -1) + 'ied'); }
    else if (/(s|x|z|ch|sh)$/.test(w)) f.push(w + 'es');
    else f.push(w + 's');
    f.push(w.endsWith('e') ? w + 'd' : w + 'ed');
    f.push(w.endsWith('e') && !w.endsWith('ee') ? w.slice(0, -1) + 'ing' : w + 'ing');
    return f;
  }

  function addForm(map, form, id) {
    const k = norm(form);
    if (!k) return;
    (map[k] = map[k] || []);
    if (!map[k].includes(id)) map[k].push(id);
  }

  function build() {
    byId = {}; single = {}; phrases = {}; maxPhrase = 1;
    for (const w of TOMDATA.vocab) {
      byId[w.id] = w;
      const forms = [w.en];
      if (w.forms) forms.push(...w.forms);
      if (w.type === 'irregular') {
        String(w.past).split('/').forEach(x => forms.push(x.trim()));
        String(w.pp).split('/').forEach(x => forms.push(x.trim()));
      }
      for (const f0 of forms) {
        const f = norm(f0).replace(/[!?.]+$/, '');
        if (!f) continue;
        if (w.type === 'chunk') {
          // Una expresión (What a pity!) se enseña como bloque: cada palabra suya queda
          // cubierta por la expresión, además de por su propia entrada si la tiene.
          f.split(/\s+/).forEach(p => addForm(single, p.replace(/[!?.,]+$/, ''), w.id));
          continue;
        }
        const parts = f.split(/\s+/);
        if (parts.length > 1) {
          maxPhrase = Math.max(maxPhrase, parts.length);
          // se flexiona la primera palabra (look for → looked for) y la última (pencil case → pencil cases)
          inflect(parts[0]).forEach(x => addForm(phrases, [x, ...parts.slice(1)].join(' '), w.id));
          inflect(parts[parts.length - 1]).forEach(x => addForm(phrases, [...parts.slice(0, -1), x].join(' '), w.id));
        } else {
          inflect(f).forEach(x => addForm(single, x, w.id));
        }
      }
    }
  }

  /** Busca una palabra suelta probando formas regulares (comparativos, -ing con consonante doble…). */
  function lookup(t) {
    if (single[t]) return single[t];
    const c = [];
    if (/(.)\1(ed|ing|er|est)$/.test(t)) c.push(t.replace(/(.)\1(ed|ing|er|est)$/, '$1'));
    if (t.endsWith('ier')) c.push(t.slice(0, -3) + 'y');
    if (t.endsWith('iest')) c.push(t.slice(0, -4) + 'y');
    if (t.endsWith('er')) c.push(t.slice(0, -2), t.slice(0, -1));
    if (t.endsWith('est')) c.push(t.slice(0, -3), t.slice(0, -2));
    if (t.endsWith('ves')) c.push(t.slice(0, -3) + 'f', t.slice(0, -3) + 'fe');
    for (const x of c) if (single[x]) return single[x];
    return null;
  }

  const CONTR = { "n't": ['not'], "'re": ['are'], "'m": ['am'], "'ll": ['will'], "'ve": ['have'], "'d": ['would'], "'s": [] };

  /**
   * Divide un texto en tokens con sus ids posibles.
   * Devuelve [{ raw, start, end, parts:[{w, ids}] , phrase? }]
   */
  function tokens(text, names) {
    const nameSet = new Set();
    (names || []).forEach(n => norm(n).split(/[\s-]+/).forEach(p => nameSet.add(p.replace(/'s$/, ''))));
    const out = [];
    const re = /[A-Za-zÀ-ÿ]+(?:['’][A-Za-z]+)?/g;
    let m;
    while ((m = re.exec(text))) {
      const raw = m[0];
      if (m.index > 0 && /\d/.test(text[m.index - 1])) continue; // 14th, 2nd, 8 p.m.
      const t = norm(raw);
      const tok = { raw, start: m.index, end: m.index + raw.length, parts: [] };
      if (nameSet.has(t) || nameSet.has(t.replace(/'s$/, ''))) { tok.name = true; out.push(tok); continue; }
      if (single[t] || lookup(t)) { tok.parts.push({ w: t, ids: single[t] || lookup(t) }); out.push(tok); continue; }
      const ap = t.indexOf("'");
      if (ap > 0) {
        let base = t.slice(0, ap), suf = t.slice(ap);
        if (suf === "'t" && base.endsWith('n')) { suf = "n't"; base = base.slice(0, -1); }
        if (base === 'ca') base = 'can';
        if (base === 'wo') base = 'will';
        if (base === 'sha') base = 'shall';
        const extra = CONTR[suf] || [];
        if (nameSet.has(base)) { tok.name = true; out.push(tok); continue; }
        tok.parts.push({ w: base, ids: single[base] || lookup(base) || [] });
        extra.forEach(x => tok.parts.push({ w: x, ids: single[x] || [] }));
        out.push(tok); continue;
      }
      tok.parts.push({ w: t, ids: [] });
      out.push(tok);
    }
    // Frases de varias palabras (pencil case, cut down, in front of…)
    for (let i = 0; i < out.length; i++) {
      for (let L = Math.min(maxPhrase, out.length - i); L >= 2; L--) {
        const key = out.slice(i, i + L).map(x => norm(x.raw)).join(' ');
        const gap = out.slice(i, i + L - 1).some((x, k) => !/^\s+$/.test(text.slice(x.end, out[i + k + 1].start)));
        if (!gap && phrases[key]) {
          for (let k = 0; k < L; k++) out[i + k].phrase = { ids: phrases[key], head: k === 0, len: L };
          i += L - 1;
          break;
        }
      }
    }
    return out;
  }

  // ---------- estados ----------
  function state(id) {
    const r = S.state.words[id];
    if (!r) return 'bloqueada';
    if (r.src === 'assumed') return 'habilitada';
    if (r.box === 0) return 'ensenada';
    if (r.box === 1 || r.verify) return 'conocida';
    return SRS.color(id) === 'verde' ? 'dominada' : 'habilitada';
  }
  const KNOWN = new Set(['conocida', 'habilitada', 'dominada']);
  const USABLE = new Set(['habilitada', 'dominada']);
  const TAUGHT = new Set(['ensenada', 'conocida', 'habilitada', 'dominada']); // modo flexible: ya enseñada, aunque esté en rojo
  const anyIn = (ids, set) => (ids || []).some(id => set.has(state(id)));

  function tokKnown(tok, set) {
    if (tok.name) return true;
    if (tok.phrase && anyIn(tok.phrase.ids, set)) return true;
    return tok.parts.length > 0 && tok.parts.every(p => anyIn(p.ids, set));
  }

  /**
   * Cobertura de un texto para el estudiante de hoy.
   * glosses: palabras con nota en español (cuentan como NO conocidas, pero están permitidas).
   */
  function coverage(text, names, glosses, soft) {
    const toks = tokens(text, names).filter(t => !t.name);
    const g = new Set(Object.keys(glosses || {}).map(norm));
    let known = 0;
    const unknown = [];
    for (const t of toks) {
      if (tokKnown(t, soft ? TAUGHT : KNOWN)) known++;
      else unknown.push(t.raw);
    }
    const total = toks.length || 1;
    return { total: toks.length, known, ratio: known / total, unknown: U.uniq(unknown), glossed: unknown.filter(u => g.has(norm(u))) };
  }

  /** ¿Todas las palabras de este fragmento (opción de respuesta) están habilitadas? */
  function usable(text, names, soft) {
    const toks = tokens(text, names);
    const bad = toks.filter(t => !tokKnown(t, soft ? TAUGHT : USABLE)).map(t => t.raw);
    return { ok: bad.length === 0, bad };
  }

  /** Palabras que no existen en ningún pack (para el validador estático). */
  function unmatched(text, names, glosses) {
    const g = new Set(Object.keys(glosses || {}).map(norm));
    return U.uniq(tokens(text, names).filter(t => !t.name && !t.phrase && t.parts.some(p => !p.ids || !p.ids.length) && !g.has(norm(t.raw))).map(t => t.raw));
  }

  /** Ids que aparecen en un texto (para enlazar palabras tocadas por el estudiante). */
  function idsOf(tok) {
    if (tok.phrase) return tok.phrase.ids;
    return U.uniq(tok.parts.flatMap(p => p.ids || []));
  }

  return { build, tokens, state, coverage, usable, unmatched, idsOf, get: id => byId[id], all: () => TOMDATA.vocab, norm };
})();
