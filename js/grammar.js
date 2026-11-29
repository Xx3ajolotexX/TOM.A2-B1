/* ==========================================================================
   grammar.js — Gramática con lecciones propias (4 pasos).
   Sesión A: (1) mini lección en español: pregunta de predicción, regla,
             4 ejemplos, error típico; palabras funcionales del tema con tarjeta;
             (2) observación: texto corto con la estructura resaltada.
   Sesión B (otro día, después de dormir): (3) práctica en formato Saber
             (huecos de 3 opciones como la Parte 4) con explicación.
   Después: (4) repaso espaciado a los 1, 3, 7, 14 y 30 días, 3 ítems mezclados.
            Si se fallan 2 de 3, la mini lección se repite.
   ========================================================================== */
window.GRAM = (function () {
  const REV = [1, 3, 7, 14, 30];
  const st = id => (S.state.grammar[id] = S.state.grammar[id] || {});
  const topics = () => TOMDATA.grammar.slice().sort((a, b) => a.desde.localeCompare(b.desde));
  const open = t => t.desde <= U.today() || !!S.state.settings.packsManual['gram:' + t.id];

  /** Qué toca hoy en el bloque de gramática. */
  function todayTask() {
    const t = U.today();
    const ts = topics().filter(open);
    const b = ts.find(x => st(x.id).aDone && !st(x.id).bDone && st(x.id).aDone < t);
    if (b) return { topic: b, kind: 'B' };
    // Un tema nuevo que ya llegó a su fecha va antes que un repaso (el repaso espera un día).
    const a = ts.find(x => !st(x.id).aDone);
    if (a) return { topic: a, kind: 'A' };
    const dueRev = ts.filter(x => st(x.id).bDone && st(x.id).due && st(x.id).due <= t).sort((p, q) => st(p.id).due.localeCompare(st(q.id).due));
    if (dueRev.length) return { topic: dueRev[0], kind: st(dueRev[0].id).redo ? 'A' : 'R' };
    const any = ts.filter(x => st(x.id).bDone);
    if (any.length) return { topic: U.pick(any), kind: 'R', extra: true };
    return null;
  }

  /** Texto con huecos numerados: (n) actual resaltado, anteriores rellenos. */
  function gapText(texto, current, filled) {
    return U.esc(texto).replace(/\((\d+)\)/g, (m, n) => {
      n = +n;
      if (filled && filled[n] != null) return `<span class="gap gap-filled ${filled[n].ok === false ? 'gap-bad' : ''}">${U.esc(filled[n].text)}</span>`;
      return `<span class="gap ${n === current ? 'gap-now' : ''}">(${n})</span>`;
    }).replace(/\n\s*\n/g, '<br><br>');
  }

  function marked(texto) { // {palabra} → resaltada
    return U.esc(texto).replace(/\{([^}]+)\}/g, '<mark>$1</mark>').replace(/\n\s*\n/g, '<br><br>');
  }

  async function runA(root, t) {
    const L = t.leccion;
    // 1. Predicción: intentar antes de la regla mejora lo que se aprende de la explicación.
    if (L.prediccion) {
      await QUIZ.run(root, { title: `${t.titulo} · ¿Qué suena bien?`, items: [{
        prompt: `<div class="q-sub">${U.esc(L.prediccion.q)}</div>`, options: L.prediccion.options.map(U.esc), answer: L.prediccion.answer,
        explain: 'Ahora mira la regla: ' + U.esc(L.prediccion.explica) }] });
    }
    // Mini lección
    await screen(root, `<h2>${U.esc(t.titulo)}</h2>
      <div class="rule">${L.regla}</div>
      <h3>Ejemplos</h3>
      <ul class="examples">${L.ejemplos.map((e, k) => `<li><button class="btn-icon say" data-k="${k}">🔊</button> <span>${marked(e.en)}</span><div class="small">${U.esc(e.es)}</div></li>`).join('')}</ul>
      <div class="error-box"><div><b>No digas:</b> <s>${U.esc(L.error.no)}</s></div><div><b>Sí di:</b> ${U.esc(L.error.si)}</div><div class="small">${U.esc(L.error.porque)}</div></div>`,
      el => el.querySelectorAll('.say').forEach(b => b.onclick = () => U.speak(L.ejemplos[+b.dataset.k].en.replace(/[{}]/g, ''))));
    // Palabras funcionales del tema (reflexivos, preposiciones…): se enseñan con tarjeta.
    const words = TOMDATA.vocab.filter(w => w.viaGramatica === t.id && !SRS.rec(w.id));
    if (words.length) {
      await screen(root, `<h2>Palabras de este tema</h2><p>Ahora vas a aprender ${words.length} palabras que usa este tema. Cada una entra a tu repaso espaciado.</p>`);
      for (let k = 0; k < words.length; k += 5) await LEARN.runBlock(root, words.slice(k, k + 5).map(w => w.id));
    }
    // 2. Observación
    const O = t.observacion;
    await screen(root, `<h2>Observa · ${U.esc(O.titulo)}</h2><div class="genre">${U.esc(O.genero)}</div><div class="reading">${marked(O.texto)}</div>`);
    if (O.pregunta) {
      await QUIZ.run(root, { title: 'Observa', items: [{ prompt: `<div class="reading small-reading">${marked(O.texto)}</div><div class="q-sub">${U.esc(O.pregunta.q)}</div>`,
        options: O.pregunta.options.map(U.esc), answer: O.pregunta.answer, explain: U.esc(O.pregunta.explica) }] });
    }
    const s = st(t.id);
    s.aDone = U.today();
    s.redo = false;
    if (s.bDone) { s.due = U.addDays(U.today(), 1); } // lección repetida: vuelve al repaso
    GAME.addXP(30);
    S.save();
    await screen(root, `<h2>✔ Lección lista</h2><p>Mañana, después de dormir, harás la práctica en formato Saber. Dormir entre la explicación y la práctica ayuda a fijar la regla.</p>`);
  }

  /** En gramática las opciones se barajan (en los ejercicios Saber se respeta el orden del autor). */
  function mix(it) { const o = U.shuffle(it.options); return { options: o.map(U.esc), answer: o.indexOf(it.options[it.answer]) }; }

  async function runB(root, t) {
    const P = t.practica;
    const filled = {};
    const items = P.items.map((it, k) => Object.assign({ n: k + 1, prompt: '', explain: U.esc(it.explica), tema: it.tema, raw: it }, mix(it)));
    // el texto se actualiza con cada respuesta
    items.forEach((it, k) => Object.defineProperty(it, 'prompt', { get: () => `<div class="genre">${U.esc(P.titulo || '')}</div><div class="reading gaptext">${gapText(P.texto, k + 1, filled)}</div><div class="q-sub">Hueco (${k + 1})</div>` }));
    const r = await QUIZ.run(root, { title: `${t.titulo} · Práctica Saber`, items, game: true,
      onAnswer: (it, ok) => { filled[it.n] = { text: it.raw.options[it.raw.answer], ok }; if (!ok) logError(t, it.raw); } });
    const s = st(t.id);
    s.bDone = U.today(); s.revN = 0; s.due = U.addDays(U.today(), REV[0]); s.score = `${r.correct}/${r.total}`;
    S.save();
    await QUIZ.results(root, r, { title: 'Práctica terminada', extra: `<p class="small">Este tema vuelve en 1, 3, 7, 14 y 30 días, mezclado con otros.</p>` });
  }

  async function runReview(root, t, extra) {
    const s = st(t.id);
    const pool = t.repaso || [];
    const start = (s.revIdx || 0) % Math.max(pool.length, 1);
    const chosen = pool.slice(start, start + 3).concat(pool.slice(0, Math.max(0, start + 3 - pool.length)));
    s.revIdx = start + 3;
    const items = chosen.map(it => Object.assign({ prompt: `<div class="q-sent">${U.esc(it.texto).replace('___', '<span class="gap gap-now">____</span>')}</div>`,
      explain: U.esc(it.explica), raw: it }, mix(it)));
    const r = await QUIZ.run(root, { title: `Repaso · ${t.titulo}`, items, game: true, onAnswer: (it, ok) => { if (!ok) logError(t, it.raw); } });
    if (!extra) {
      if (r.total - r.correct >= 2) { s.redo = true; s.due = U.today(); }
      else { s.revN = (s.revN || 0) + 1; s.due = s.revN < REV.length ? U.addDays(U.today(), REV[s.revN]) : U.addDays(U.today(), 30); }
    }
    S.save();
    await QUIZ.results(root, r, { title: 'Repaso de gramática', extra: s.redo ? '<p class="warn">Fallaste 2 de 3: la próxima vez repasas la mini lección.</p>' : '' });
  }

  function logError(t, it) {
    S.state.saber.errors.push({ date: U.today(), part: 'Gramática', tipo: 'gramática', tema: it.tema || t.id, item: (it.texto || '').slice(0, 80), correcta: it.options[it.answer] });
  }

  function screen(root, html, after) {
    return new Promise(r => {
      root.innerHTML = `<div class="panel lesson">${html}<button class="btn btn-next">Continuar ▶</button></div>`;
      if (after) after(root);
      root.querySelector('.btn-next').onclick = r;
      window.scrollTo(0, 0);
    });
  }

  /** Bloque de la sesión diaria. */
  async function sessionBlock(root) {
    const task = todayTask();
    if (!task) return LEARN.info(root, 'Gramática', 'Hoy no hay tema de gramática pendiente.');
    if (task.kind === 'A') return runA(root, task.topic);
    if (task.kind === 'B') return runB(root, task.topic);
    return runReview(root, task.topic, task.extra);
  }

  return { topics, open, todayTask, runA, runB, runReview, sessionBlock, gapText, marked, st };
})();
