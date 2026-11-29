/* ==========================================================================
   saber.js — Módulo Prueba Saber 11 (Partes 1, 2, 3, 4, 5, 5A, 6 y 7).
   Cada ejercicio replica la estructura exacta de su parte (ver validator.js).
   - Práctica: retroalimentación después de cada pregunta, con explicación,
     tipo de pregunta y, en las lecturas, la frase del texto donde está la pista.
   - Examen (simulacro): sin retroalimentación hasta el final; reporte por
     parte, por tipo de pregunta y por tema.
   - Cuaderno de errores: parte, tipo, tema y palabra o estructura fallada.
   ========================================================================== */
window.SABER = (function () {
  const PARTS = VALID.PARTS;
  const INSTR = {
    '1': 'Lea las descripciones (1-5). ¿Qué palabra de la lista (A-H) concuerda con cada descripción? La palabra del ejemplo ya está usada. Sobran dos palabras.',
    '2': '¿Dónde puede ver estos avisos? Marque A, B o C.',
    '3': 'Complete las conversaciones. Marque A, B o C.',
    '4': 'Lea el texto y seleccione la palabra correcta para cada espacio. Marque A, B o C.',
    '5': 'Lea el texto y responda las preguntas. Marque A, B o C.',
    '5A': 'Lea el texto y responda las preguntas. Marque A, B o C.',
    '6': 'Lea el texto y responda las preguntas. Marque A, B, C o D.',
    '7': 'Lea el texto y seleccione la palabra correcta para cada espacio. Marque A, B, C o D.'
  };
  const TIPO = { literal: 'Literal', parafrasis: 'Literal con paráfrasis', inferencial: 'Inferencial', global: 'Global (propósito, audiencia o título)', proposito: 'Propósito del autor', opinion: 'Opinión', actitud: 'Actitud', reaccion: 'Reacción', titulo: 'Mejor título', aviso: 'Función del aviso', pragmatica: 'Pragmática', gramatica: 'Gramática', vocabulario: 'Vocabulario', colocacion: 'Colocación', conector: 'Conector', definicion: 'Definición' };
  const CONF_PARTS = ['3', '5', '5A', '6'];

  const cfg = () => window.TOMCONFIG || {};
  function partOpen(p) {
    const d = (cfg().partes || {})[p];
    return (d && d <= U.today()) || !!S.state.settings.partesManual[p];
  }
  const exercises = p => TOMDATA.saber.filter(e => e.part === p && !e.diagnostico && !e.reserva && VALID.valid(e));
  const doneCount = p => TOMDATA.saber.filter(e => e.part === p && S.state.saber.done[e.id]).reduce((a, e) => a + S.state.saber.done[e.id].length, 0);
  function lastDone(e) { const d = S.state.saber.done[e.id]; return d && d.length ? d[d.length - 1].date : null; }

  /** Ejercicios listos hoy (vocabulario enseñado y no repetido en 21 días). */
  function readyList(p) {
    return exercises(p).filter(e => { const l = lastDone(e); return (!l || U.diffDays(l, U.today()) >= 21) && VALID.ready(e).ok; })
      .sort((a, b) => (lastDone(a) ? 1 : 0) - (lastDone(b) ? 1 : 0));
  }

  /** Para la sesión diaria: la siguiente parte de la rotación que tenga un ejercicio listo. */
  function pickForToday() {
    const open = PARTS.filter(partOpen);
    for (let k = 0; k < open.length; k++) {
      const p = open[(S.state.saber.rot + k) % open.length];
      const r = readyList(p);
      if (r.length) { S.state.saber.rot = (S.state.saber.rot + k + 1) % open.length; return r[0]; }
    }
    // Plan B: si nada está listo, se acepta un ejercicio cuyas palabras YA FUERON ENSEÑADAS
    // aunque algunas sigan en rojo. Nunca se muestra una palabra que no se haya enseñado.
    for (const p of open) {
      const r = exercises(p).filter(e => { const l = lastDone(e); return (!l || U.diffDays(l, U.today()) >= 21) && VALID.ready(e, true).ok; });
      if (r.length) { r[0]._soft = true; return r[0]; }
    }
    return null;
  }

  // ---------- panel del texto (lecturas y huecos) ----------
  function textPanel(ex) {
    if (!ex.texto) return '';
    const isGap = ex.part === '4' || ex.part === '7';
    return `<details class="textpanel" open><summary>📄 ${U.esc(ex.titulo || 'Texto')}</summary><div class="reading ${isGap ? 'gaptext' : ''}" data-text></div></details>`;
  }
  function renderText(root, ex, filled, current, pista) {
    const el = root.querySelector('[data-text]');
    if (!el) return;
    if (ex.part === '4' || ex.part === '7') {
      el.innerHTML = GRAM.gapText(ex.texto, current, filled);
      const g = el.querySelector('.gap-now');
      if (g) el.scrollTop = Math.max(0, g.offsetTop - el.offsetTop - 40);
      return;
    }
    const at = pista ? ex.texto.indexOf(pista) : -1;
    const html = tappable(ex.texto, ex, at >= 0 ? [at, at + pista.length] : null);
    el.innerHTML = html.replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, '<br>');
    bindTaps(el, ex);
    const m = el.querySelector('mark.pista');
    if (m) el.scrollTop = Math.max(0, m.offsetTop - el.offsetTop - 30); // el texto tiene su propio scroll
  }
  /** Palabras tocables: el estudiante marca las que no conoce (van a su cola de aprendizaje).
      hl = [inicio, fin] del fragmento que se resalta como pista. */
  function tappable(text, ex, hl) {
    const toks = LX.tokens(text, ex.names);
    const starts = new Map(toks.map((t, k) => [t.start, k]));
    let out = '', open = false;
    for (let i = 0; i < text.length; i++) {
      if (hl && i === hl[0]) { out += '<mark class="pista">'; open = true; }
      if (hl && open && i >= hl[1]) { out += '</mark>'; open = false; }
      if (starts.has(i)) {
        const k = starts.get(i), t = toks[k];
        out += `<span class="tw" data-t="${k}">${U.esc(t.raw)}</span>`;
        i = t.end - 1;
        if (hl && open && t.end >= hl[1]) { out += '</mark>'; open = false; }
        continue;
      }
      out += U.esc(text[i]);
    }
    if (open) out += '</mark>';
    return out;
  }
  function bindTaps(el, ex) {
    const toks = LX.tokens(ex.texto, ex.names);
    el.querySelectorAll('.tw').forEach(s => s.onclick = () => {
      const t = toks[+s.dataset.t];
      if (!t || t.name) return;
      const gloss = ex.glosses && (ex.glosses[t.raw] || ex.glosses[t.raw.toLowerCase()]);
      const ids = LX.idsOf(t);
      popup(s, gloss ? `<b>${U.esc(t.raw)}</b>: ${U.esc(gloss)}` : `<b>${U.esc(t.raw)}</b><br><button class="btn-small mark">Marcar para repasar</button>`, box => {
        const b = box.querySelector('.mark');
        if (b) b.onclick = () => {
          ids.forEach(id => { if (SRS.rec(id)) SRS.answer(id, false); else if (!S.state.queue.includes(id)) S.state.queue.push(id); });
          S.save(); s.classList.add('tw-marked'); box.innerHTML = 'Anotada. Volverá en tu repaso.';
        };
      });
    });
  }
  function popup(anchor, html, after) {
    document.querySelectorAll('.pop').forEach(p => p.remove());
    const box = document.createElement('div');
    box.className = 'pop';
    box.innerHTML = html + '<button class="pop-x" aria-label="Cerrar">✕</button>';
    document.body.appendChild(box);
    const r = anchor.getBoundingClientRect();
    box.style.top = (window.scrollY + r.bottom + 6) + 'px';
    box.style.left = Math.max(8, Math.min(window.innerWidth - 230, r.left)) + 'px';
    box.querySelector('.pop-x').onclick = () => box.remove();
    if (after) after(box);
  }

  // ---------- construcción de preguntas por parte ----------
  function buildItems(ex, filled) {
    const L = U.LETTERS;
    if (ex.part === '1') {
      const list = `<div class="wordlist">${ex.palabras.map((w, k) => `<span class="${L[k] === ex.ejemplo.answer ? 'used' : ''}"><b>${L[k]}</b> ${U.esc(w)}</span>`).join('')}</div>`;
      return ex.items.map((it, k) => ({ n: k + 1, prompt: `${list}<div class="q-sent"><b>${k + 1}.</b> ${U.esc(it.texto)}</div>`,
        options: ex.palabras.map((w, j) => U.esc(w)), answer: L.indexOf(it.answer), explain: U.esc(it.explica || ''), raw: it, tipo: 'definicion', compact: true }));
    }
    if (ex.part === '2') return ex.items.map((it, k) => ({ n: k + 1, prompt: `<div class="sign">${U.esc(it.aviso).replace(/\n/g, '<br>')}</div><div class="q-sub">${k + 1}. ¿Dónde puede ver este aviso?</div>`,
      options: it.options.map(U.esc), answer: it.answer, explain: U.esc(it.explica || ''), raw: it, tipo: 'aviso' }));
    if (ex.part === '3') return ex.items.map((it, k) => ({ n: k + 1, prompt: `<div class="bubble">${U.esc(it.dice)}</div><div class="q-sub">${k + 1}. ¿Cuál es la respuesta lógica?</div>`,
      options: it.options.map(U.esc), answer: it.answer, explain: U.esc(it.explica || ''), raw: it, tipo: 'pragmatica', audio: it.dice, confidence: true }));
    if (ex.part === '4' || ex.part === '7') return ex.items.map((it, k) => ({ n: k + 1, prompt: `<div class="q-sub">Hueco <b>(${k + 1})</b> · mira el texto arriba</div>`,
      options: it.options.map(U.esc), answer: it.answer, explain: U.esc(it.explica || ''), raw: it, tipo: it.tipo || (ex.part === '4' ? 'gramatica' : 'vocabulario') }));
    return ex.items.map((it, k) => ({ n: k + 1, prompt: `<div class="q-sent"><b>${k + 1}.</b> ${U.esc(it.q)}</div>`,
      options: it.options.map(U.esc), answer: it.answer, raw: it, tipo: it.tipo, confidence: CONF_PARTS.includes(ex.part),
      explain: `<span class="tipo">${U.esc(TIPO[it.tipo] || it.tipo || '')}</span> ${U.esc(it.explica || '')}${it.pista ? `<div class="small">La pista está resaltada en el texto.</div>` : ''}` }));
  }

  function exampleHTML(ex) {
    const e = ex.ejemplo, L = U.LETTERS;
    if (!e) return '';
    let q = '';
    if (ex.part === '1') q = `<div class="q-sent"><b>0.</b> ${U.esc(e.texto)}</div><div>Respuesta: <b>${e.answer}</b> (${U.esc(ex.palabras[L.indexOf(e.answer)])})</div>`;
    else if (ex.part === '2') q = `<div class="sign">${U.esc(e.aviso)}</div><div>${e.options.map((o, k) => `${L[k]}. ${U.esc(o)}`).join(' · ')}</div><div>Respuesta: <b>${L[e.answer]}</b></div>`;
    else if (ex.part === '3') q = `<div class="bubble">${U.esc(e.dice)}</div><div>${e.options.map((o, k) => `${L[k]}. ${U.esc(o)}`).join(' · ')}</div><div>Respuesta: <b>${L[e.answer]}</b></div>`;
    else if (ex.part === '4' || ex.part === '7') q = `<div>(0) ${e.options.map((o, k) => `${L[k]}. ${U.esc(o)}`).join(' · ')}</div><div>Respuesta: <b>${L[e.answer]}</b> (${U.esc(e.options[e.answer])})</div>`;
    else q = `<div class="q-sent"><b>0.</b> ${U.esc(e.q)}</div><div>${e.options.map((o, k) => `${L[k]}. ${U.esc(o)}`).join(' · ')}</div><div>Respuesta: <b>${L[e.answer]}</b></div>`;
    return `<div class="example"><div class="tag">Ejemplo resuelto</div>${q}</div>`;
  }

  function intro(root, ex, mode) {
    return new Promise(r => {
      root.innerHTML = `<div class="panel">
        <div class="tag">${U.esc(VALID.SPEC[ex.part].label)}${ex.diagnostico ? ' · entrada' : ''}</div>
        <h2>${U.esc(ex.titulo || '')}</h2>
        <p class="instr">${U.esc(INSTR[ex.part])}</p>
        ${exampleHTML(ex)}
        ${ex._soft ? '<p class="warn small">Este ejercicio usa palabras que todavía estás consolidando (en rojo). Es buena práctica para fijarlas.</p>' : ''}
        ${ex.estado ? `<p class="small">Contenido ${U.esc(ex.estado)}.</p>` : ''}
        <button class="btn btn-next">${mode === 'exam' ? 'Empezar' : 'Empezar práctica'} ▶</button></div>`;
      root.querySelector('.btn-next').onclick = r;
    });
  }

  /**
   * Corre un ejercicio. mode: 'practice' (con retroalimentación) | 'exam' (sin ella).
   * Devuelve { correct, total, answers:[{n, ok, chosen, tipo, tema}] }.
   */
  async function run(root, ex, mode) {
    mode = mode || 'practice';
    await intro(root, ex, mode);
    const filled = {};
    // En las Partes 4 y 7 el hueco (0) aparece ya resuelto, como en la prueba.
    if ((ex.part === '4' || ex.part === '7') && ex.ejemplo) filled[0] = { text: ex.ejemplo.options[ex.ejemplo.answer], ok: null };
    root.innerHTML = `${textPanel(ex)}<div class="qarea"></div>`;
    renderText(root, ex, filled, 1);
    const items = buildItems(ex, filled);
    const answers = [];
    const qarea = root.querySelector('.qarea');
    let r;
    const onAnswer = (it, ok, chosen, conf) => {
      const raw = it.raw;
      answers.push({ n: it.n, ok, chosen, conf, tipo: it.tipo, tema: raw.tema || null });
      if (ex.part === '4' || ex.part === '7') filled[it.n] = { text: raw.options[raw.answer], ok: mode === 'exam' ? null : ok };
      if (!ex.diagnostico && raw.target) SRS.answer(raw.target, ok);
      if (!ok) S.state.saber.errors.push({ date: U.today(), part: ex.part, exId: ex.id, n: it.n, tipo: it.tipo, tema: raw.tema || '', target: raw.target || null,
        item: (raw.q || raw.texto || raw.aviso || raw.dice || `hueco ${it.n}`).slice(0, 90), correcta: ex.part === '1' ? ex.palabras[U.LETTERS.indexOf(raw.answer)] : raw.options[raw.answer], conf, diag: !!ex.diagnostico });
      const nextN = it.n + 1;
      renderText(root, ex, filled, nextN, mode === 'practice' ? raw.pista : null);
      S.save();
    };
    if (mode === 'exam') r = await examRun(qarea, items, onAnswer, ex);
    else r = await QUIZ.run(qarea, { title: VALID.SPEC[ex.part].label, items, onAnswer, game: true, confidence: S.state.settings.confianza });
    if (!ex.diagnostico) {
      (S.state.saber.done[ex.id] = S.state.saber.done[ex.id] || []).push({ date: U.today(), score: r.correct, total: r.total, mode });
    }
    S.save();
    return { correct: answers.filter(a => a.ok).length, total: answers.length, answers, ex };
  }

  /** Modo examen: elegir y pasar, sin decir si estuvo bien. */
  function examRun(root, items, onAnswer) {
    return new Promise(resolve => {
      let i = 0;
      const show = () => {
        if (i >= items.length) return resolve({ correct: 0, total: items.length });
        const it = items[i];
        root.innerHTML = `<div class="q-prompt">${it.prompt}</div><div class="q-options ${it.compact ? 'compact' : ''}">${it.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="opt-l">${U.LETTERS[k]}</span><span>${o}</span></button>`).join('')}</div>`;
        root.querySelectorAll('.opt').forEach(b => b.onclick = () => { onAnswer(it, +b.dataset.k === it.answer, +b.dataset.k, null); i++; show(); });
      };
      show();
    });
  }

  /** Simulacro: varios ejercicios seguidos, con cronómetro y reporte final. */
  async function simulacro(root, list, opts) {
    opts = opts || {};
    const t0 = Date.now();
    const all = [];
    const holder = document.createElement('div');
    root.innerHTML = `<div class="simbar">⏱ <span class="simclock">0:00</span> · ${U.esc(opts.title || 'Simulacro')}</div>`;
    root.appendChild(holder);
    const clock = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); const el = root.querySelector('.simclock'); if (el) el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000);
    for (const ex of list) { const r = await run(holder, ex, 'exam'); all.push(r); }
    clearInterval(clock);
    const mins = Math.round((Date.now() - t0) / 60000);
    const rep = report(all);
    S.state.saber.sims.push({ date: U.today(), kind: opts.kind || 'simulacro', mins, byPart: rep.byPart, total: rep.total, correct: rep.correct });
    S.save();
    await showReport(root, rep, all, Object.assign({ mins }, opts));
    return rep;
  }

  function report(all) {
    const byPart = {}, byTipo = {}, byTema = {};
    let total = 0, correct = 0;
    for (const r of all) {
      const p = r.ex.part;
      byPart[p] = byPart[p] || { c: 0, t: 0 };
      for (const a of r.answers) {
        total++; if (a.ok) correct++;
        byPart[p].t++; if (a.ok) byPart[p].c++;
        const tp = TIPO[a.tipo] || a.tipo || '—';
        byTipo[tp] = byTipo[tp] || { c: 0, t: 0 }; byTipo[tp].t++; if (a.ok) byTipo[tp].c++;
        if (a.tema) { byTema[a.tema] = byTema[a.tema] || { c: 0, t: 0 }; byTema[a.tema].t++; if (a.ok) byTema[a.tema].c++; }
      }
    }
    return { byPart, byTipo, byTema, total, correct };
  }

  function showReport(root, rep, all, opts) {
    return new Promise(res => {
      const row = (k, v) => `<tr><td>${U.esc(k)}</td><td>${v.c}/${v.t}</td><td><div class="bar"><div class="bar-fill" style="width:${Math.round(100 * v.c / v.t)}%"></div></div></td></tr>`;
      const wrong = all.flatMap(r => r.answers.filter(a => !a.ok).map(a => ({ a, ex: r.ex })));
      root.innerHTML = `<div class="panel">
        <h2>${U.esc(opts.title || 'Reporte del simulacro')}</h2>
        <div class="big-score">${rep.correct}/${rep.total}</div>
        <p class="small">Tiempo: ${opts.mins} min</p>
        <h3>Por parte</h3><table class="rep">${PARTS.filter(p => rep.byPart[p]).map(p => row('Parte ' + p, rep.byPart[p])).join('')}</table>
        <h3>Por tipo de pregunta</h3><table class="rep">${Object.entries(rep.byTipo).map(([k, v]) => row(k, v)).join('')}</table>
        ${Object.keys(rep.byTema).length ? `<h3>Por tema</h3><table class="rep">${Object.entries(rep.byTema).map(([k, v]) => row(k, v)).join('')}</table>` : ''}
        <h3>Revisión de errores (${wrong.length})</h3>
        <div class="review">${wrong.map(({ a, ex }) => {
          const it = ex.items[a.n - 1];
          const ans = ex.part === '1' ? ex.palabras[U.LETTERS.indexOf(it.answer)] : it.options[it.answer];
          return `<div class="rev-item"><div class="tag">Parte ${ex.part} · ${a.n}</div><div>${U.esc(it.q || it.texto || it.aviso || it.dice || 'Hueco ' + a.n)}</div><div>Correcta: <b>${U.esc(ans)}</b></div><div class="small">${U.esc(it.explica || '')}</div></div>`;
        }).join('')}</div>
        <button class="btn btn-next">Terminar ▶</button></div>`;
      root.querySelector('.btn-next').onclick = res;
    });
  }

  /** Mini simulacro del sábado: un ejercicio listo de cada parte abierta, hasta ~20 preguntas. */
  async function miniSim(root) {
    const list = [];
    let n = 0;
    for (const p of PARTS.filter(partOpen)) {
      const r = exercises(p).filter(e => VALID.ready(e).ok).sort((a, b) => (lastDone(a) || '').localeCompare(lastDone(b) || ''));
      if (r.length && n < 20) { list.push(r[0]); n += r[0].items.length; }
    }
    if (!list.length) return LEARN.info(root, 'Mini simulacro', 'Todavía no hay ejercicios listos con tu vocabulario. Hoy haz un repaso extra.');
    return simulacro(root, list, { title: 'Mini simulacro del sábado', kind: 'mini' });
  }

  /** Simulacro de entrada (Fase 0): los 8 ejercicios de diagnóstico, 55 preguntas. */
  function entrada(root) {
    const list = PARTS.map(p => TOMDATA.saber.find(e => e.part === p && e.diagnostico)).filter(Boolean);
    return simulacro(root, list, { title: 'Simulacro de entrada (55 preguntas)', kind: 'entrada' });
  }

  return { PARTS, INSTR, TIPO, partOpen, exercises, readyList, pickForToday, run, simulacro, miniSim, entrada, doneCount, textPanel, renderText, report };
})();
