/* ==========================================================================
   items.js — Genera preguntas de vocabulario según la "escalera de recuperación".
   Toda pregunta es de reconocimiento y selección múltiple (nunca se escribe).
     Caja 0-1 → palabra en inglés → significado en español (distractores de otros temas)
     Caja 2-3 → audio o frase en inglés → significado (distractores del mismo tema)
     Caja 4+  → solo inglés: definición → palabra (como la Parte 1),
                sinónimo (como las Partes 5/5A) o respuesta a una frase (Parte 3)
   ========================================================================== */
window.ITEMS = (function () {
  const words = () => TOMDATA.vocab;
  const keyWords = es => String(es).toLowerCase().split(/[;,()/]| y | o /).map(s => s.trim()).filter(s => s.length > 2);

  /** Distractores en español: misma categoría gramatical; del mismo tema si sameCat. */
  function esDistractors(w, n, sameCat) {
    const ans = new Set(keyWords(w.es));
    const ok = x => x.id !== w.id && x.es !== w.es && !keyWords(x.es).some(k => ans.has(k)) && x.type !== 'chunk';
    let pool = words().filter(x => ok(x) && x.pos === w.pos && (sameCat ? x.cat === w.cat : x.cat !== w.cat));
    if (pool.length < n) pool = pool.concat(words().filter(x => ok(x) && x.pos === w.pos));
    if (pool.length < n) pool = pool.concat(words().filter(ok));
    const seen = new Set([w.es]);
    const out = [];
    for (const x of U.shuffle(pool)) { if (!seen.has(x.es)) { seen.add(x.es); out.push(x.es); } if (out.length >= n) break; }
    return out;
  }

  /** Distractores en inglés: solo palabras HABILITADAS (nunca se muestra en inglés algo no enseñado). */
  function enDistractors(w, n, filter) {
    const usable = x => ['habilitada', 'dominada'].includes(LX.state(x.id));
    let pool = words().filter(x => x.id !== w.id && x.type !== 'irregular' && usable(x) && (!filter || filter(x)));
    const same = pool.filter(x => x.cat === w.cat && x.pos === w.pos);
    const pos = pool.filter(x => x.pos === w.pos);
    const chosen = U.uniq(U.shuffle(same).concat(U.shuffle(pos)).map(x => x.en)).filter(e => e.toLowerCase() !== w.en.toLowerCase());
    return chosen.slice(0, n);
  }

  function build(prompt, answerText, distractors, extra) {
    const options = U.shuffle([answerText].concat(distractors));
    return Object.assign({ prompt, options: options.map(U.esc), answer: options.indexOf(answerText) }, extra || {});
  }

  const show = w => w.show || w.en;
  const big = (w, sub) => `<div class="q-word">${U.esc(show(w))}</div>${sub ? `<div class="q-sub">${sub}</div>` : ''}`;

  // ---------- verbos irregulares ----------
  function irregular(w, level) {
    const base = w.en, past = String(w.past).split('/')[0].trim(), pp = String(w.pp).split('/')[0].trim();
    const triple = `${base} — ${w.past} — ${w.pp}`;
    if (level <= 1) {
      return build(`<div class="q-word">${U.esc(triple)}</div><div class="q-sub">¿Qué significa este verbo?</div>`, w.es.split(';')[0], esDistractors(w, 3, true), { audio: `${base}, ${w.past}, ${w.pp}`, id: w.id, kind: 'irr-es' });
    }
    const reg = base.endsWith('e') ? base + 'd' : base + 'ed';
    if (level <= 3) {
      const askPast = Math.random() < 0.6 || past === pp;
      const ans = askPast ? past : pp;
      const others = U.uniq([askPast ? pp : past, reg, base.endsWith('y') ? base + 'ing' : base + 'ing', base + 's']).filter(x => x !== ans).slice(0, 3);
      return build(`<div class="q-sub">${askPast ? 'Pasado' : 'Participio (I have …)'} de</div><div class="q-word">${U.esc(base)}</div>`, ans, others, { id: w.id, kind: 'irr-form' });
    }
    // caja 4+: hueco en una frase (formato Parte 4)
    const forms = U.uniq(String(w.past).split('/').concat(String(w.pp).split('/')).map(s => s.trim()));
    const used = forms.find(f => new RegExp(`\\b${f}\\b`, 'i').test(w.ex || ''));
    if (w.ex && used) {
      const gap = U.esc(w.ex).replace(new RegExp(`\\b${used}\\b`, 'i'), '<span class="gap">____</span>');
      const others = U.uniq([base, used === past ? pp : past, reg, base + 'ing']).filter(x => x.toLowerCase() !== used.toLowerCase()).slice(0, 2);
      return build(`<div class="q-sent">${gap}</div><div class="q-sub">Elige la forma correcta.</div>`, used, others, { id: w.id, kind: 'irr-gap' });
    }
    return irregular(w, 2);
  }

  // ---------- expresiones de conversación (Parte 3) ----------
  function chunk(w, level) {
    if (level <= 1 || !w.ctx) {
      return build(big(w, '¿Qué significa esta respuesta?'), w.es, esChunk(w, 3), { audio: w.en, id: w.id, kind: 'chunk-es' });
    }
    const others = words().filter(x => x.type === 'chunk' && x.id !== w.id && ['habilitada', 'dominada'].includes(LX.state(x.id))).map(x => x.en);
    if (others.length < 2) return build(big(w, '¿Qué significa esta respuesta?'), w.es, esChunk(w, 3), { audio: w.en, id: w.id, kind: 'chunk-es' });
    return build(`<div class="bubble">${U.esc(w.ctx)}</div><div class="q-sub">¿Cuál es la mejor respuesta?</div>`, w.en, U.sample(others, 2), { audio: w.ctx, id: w.id, kind: 'chunk-p3' });
  }
  function esChunk(w, n) {
    const pool = words().filter(x => x.type === 'chunk' && x.id !== w.id).map(x => x.es);
    const extra = ['¿Cuánto cuesta?', 'Hasta luego.', 'Muy temprano.', 'Lo siento mucho.', '¡Buena suerte!', 'No tengo tiempo.'];
    return U.sample(U.uniq(pool.concat(extra)).filter(x => x !== w.es), n);
  }

  /**
   * Pregunta de vocabulario para una palabra.
   * mode: 'auto' (según su caja), 'basic' (palabra → español), 'diag' (diagnóstico)
   */
  function forWord(id, mode) {
    const it = makeItem(id, mode);
    if (it) { const w = LX.get(id); it.id = id; it.label = show(w); }
    return it;
  }

  function makeItem(id, mode) {
    const w = LX.get(id);
    if (!w) return null;
    const r = SRS.rec(id);
    const level = mode === 'auto' && r ? r.box : 0;
    if (w.type === 'irregular') return irregular(w, level);
    if (w.type === 'chunk') return chunk(w, level);

    if (level >= 4) {
      // Definición en inglés → palabra (solo si la definición se entiende y hay distractores habilitados)
      if (w.def && LX.coverage(w.def).ratio >= 0.95) {
        const d = enDistractors(w, 3);
        if (d.length === 3) return build(`<div class="q-sent">${U.esc(w.def)}</div><div class="q-sub">¿Qué palabra corresponde a la descripción?</div>`, show(w), d, { id, kind: 'def', audio: w.def });
      }
      // Sinónimo ya habilitado (prepara la paráfrasis de las Partes 5 y 5A)
      const para = (w.para || []).map(p => TOMDATA.vocab.find(x => x.en === p)).find(x => x && ['habilitada', 'dominada'].includes(LX.state(x.id)));
      if (para) {
        const d = enDistractors(w, 3, x => x.id !== para.id);
        if (d.length === 3) return build(`<div class="q-word">${U.esc(show(w))}</div><div class="q-sub">¿Qué palabra significa casi lo mismo?</div>`, para.en, d, { id, kind: 'para' });
      }
    }
    if (level >= 2) {
      if (w.ex && Math.random() < 0.55) {
        return build(`<div class="q-sent">${U.highlight(w.ex, w.en)}</div><div class="q-sub">¿Qué significa <b>${U.esc(show(w))}</b> en esta frase?</div>`, w.es, esDistractors(w, 3, true), { id, kind: 'sent', audio: w.ex });
      }
      return build(`<div class="q-audio">🔊</div><div class="q-sub">Escucha. ¿Qué significa?</div>`, w.es, esDistractors(w, 3, true), { id, kind: 'audio', audio: w.en, autoAudio: true, reveal: show(w) });
    }
    return build(big(w), w.es, esDistractors(w, 3, false), { id, kind: 'basic', audio: w.en });
  }

  return { forWord, esDistractors, enDistractors };
})();
