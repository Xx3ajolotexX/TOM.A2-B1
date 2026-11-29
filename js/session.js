/* ==========================================================================
   session.js — Sesión diaria (25-30 minutos) y ritmo semanal.
   Lunes a viernes: 1 Calentamiento · 2 Aprender · 3 Gramática · 4 Parte de la
   prueba · 5 Lectura · 6 Cierre.
   Sábado: calentamiento + mini simulacro de ~20 preguntas + cierre.
   Domingo: descanso o 5 minutos de repaso.
   Fase 0 (27-30 de noviembre): diagnóstico + simulacro de entrada.
   El orden importa: las palabras de hoy se recuperan sin apoyo en el cierre
   (unos 20 minutos después) y otra vez mañana, después de dormir.
   ========================================================================== */
window.SESSION = (function () {
  const BLOCKS = {
    diagnostico:  { name: 'Diagnóstico', min: 8, icon: '🧭', desc: 'Rondas de 20 palabras básicas. Responde solo si la sabes.' },
    entrada:      { name: 'Simulacro de entrada', min: 60, icon: '📋', desc: 'Las 55 preguntas, una vez, para ver tu punto de partida. No cuenta para tu dominio.' },
    calentamiento:{ name: 'Calentamiento', min: 3, icon: '🔥', desc: 'Palabras vencidas: primero las rojas.' },
    aprender:     { name: 'Aprender', min: 7, icon: '🃏', desc: 'Palabras nuevas con tarjeta y prueba con apoyo.' },
    gramatica:    { name: 'Gramática', min: 5, icon: '📐', desc: 'Mini lección, práctica Saber o repaso espaciado.' },
    saber:        { name: 'Parte de la prueba', min: 8, icon: '🎯', desc: 'Un ejercicio completo de una parte, en rotación.' },
    lectura:      { name: 'Lectura', min: 5, icon: '📖', desc: 'Texto del género de la prueba con palabras que ya conoces.' },
    cierre:       { name: 'Cierre', min: 2, icon: '🌙', desc: 'Recuperas las palabras de hoy sin ayuda y repites lo fallado.' },
    minisim:      { name: 'Mini simulacro', min: 20, icon: '⚔️', desc: 'Unas 20 preguntas mezcladas de las partes abiertas.' },
    repaso5:      { name: 'Repaso de domingo', min: 5, icon: '☀️', desc: 'Opcional: 5 minutos de repaso. Si no, ¡descansa!' }
  };
  const cfg = () => window.TOMCONFIG || {};
  const sess = d => (S.state.sessions[d] = S.state.sessions[d] || { done: {}, taught: [], failed: [] });

  function phase(d) {
    const c = cfg().fases || {};
    if (d < (c.fase1 || '2026-12-01')) return 0;
    if (d < (c.fase2 || '2027-01-01')) return 1;
    if (d < (c.fase3 || '2027-05-01')) return 2;
    return 3;
  }

  function plan(d) {
    d = d || U.today();
    const diagDone = DIAG.progress().done;
    if (phase(d) === 0) {
      const p = [];
      if (!diagDone) p.push('diagnostico');
      if (!S.state.saber.sims.some(s => s.kind === 'entrada')) p.push('entrada');
      if (!p.length) p.push('calentamiento');
      return p;
    }
    const dw = U.dow(d);
    if (dw === 0) return ['repaso5'];
    const pre = diagDone ? [] : ['diagnostico'];
    if (dw === 6) return pre.concat(['calentamiento', 'minisim', 'cierre']);
    return pre.concat(['calentamiento', 'aprender', 'gramatica', 'saber', 'lectura', 'cierre']);
  }

  async function runBlock(root, b) {
    const d = U.today();
    const s = sess(d);
    if (!s.start) s.start = Date.now();
    if (b === 'diagnostico') { const r = await DIAG.round(root); if (r) await QUIZ.results(root, r, { title: 'Diagnóstico', extra: `<p class="small">Avance del diagnóstico: ${DIAG.progress().pct} %. ${DIAG.progress().done ? '¡Terminado!' : 'Puedes hacer otra ronda desde Inicio.'}</p>` }); }
    else if (b === 'entrada') await SABER.entrada(root);
    else if (b === 'calentamiento') await warmup(root, s, true);
    else if (b === 'repaso5') await warmup(root, s, false);
    else if (b === 'aprender') { const t = await LEARN.sessionBlock(root); s.taught = U.uniq(s.taught.concat(t)); }
    else if (b === 'gramatica') await GRAM.sessionBlock(root);
    else if (b === 'saber') await saberBlock(root);
    else if (b === 'lectura') await LECT.sessionBlock(root);
    else if (b === 'minisim') await SABER.miniSim(root);
    else if (b === 'cierre') await closing(root, s);
    s.done[b] = true;
    const p = plan(d);
    if (p.every(x => s.done[x])) GAME.sessionDone(d);
    S.save();
  }

  /** Calentamiento: repaso de palabras vencidas con tiempo y vidas (niveles de TOM). */
  async function warmup(root, s, timed) {
    const due = SRS.dueList();
    if (!due.length) return LEARN.info(root, '🔥 Calentamiento', 'No tienes palabras vencidas hoy. ¡Bien!');
    const L = GAME.level();
    const ids = due.slice(0, 10);
    const items = ids.map(id => ITEMS.forWord(id, 'auto')).filter(Boolean);
    const r = await QUIZ.run(root, {
      title: `${timed ? 'Calentamiento' : 'Repaso'} · ${L.icon} ${L.name}`, items, game: true,
      time: timed ? L.time : null, lives: timed ? L.lives : null,
      onAnswer: (it, ok, k, conf) => { SRS.answer(it.id, ok); if (!ok) s.failed.push({ id: it.id, conf }); S.save(); }
    });
    const left = SRS.dueList().length;
    await QUIZ.results(root, r, { title: 'Calentamiento', extra: left ? `<p class="small">Quedan ${left} repasos vencidos: puedes hacerlos en “Repaso libre”.</p>` : '' });
  }

  async function saberBlock(root) {
    const ex = SABER.pickForToday();
    if (!ex) {
      return LEARN.info(root, '🎯 Parte de la prueba', 'Hoy no hay un ejercicio listo: las palabras que necesitan todavía se están consolidando. Esto es normal los primeros días de cada pack. Mañana habrá más.');
    }
    const r = await SABER.run(root, ex, 'practice');
    await QUIZ.results(root, { correct: r.correct, total: r.total, results: [] }, { title: VALID.SPEC[ex.part].label });
  }

  /** Cierre: recuperación sin apoyo de las palabras de hoy + Focus Training de lo fallado. */
  async function closing(root, s) {
    const t = U.today();
    const todays = Object.entries(S.state.words).filter(([, r]) => r.learned === t && r.src === 'teach' && r.lastUp !== t).map(([id]) => id);
    if (todays.length) {
      const items = U.shuffle(todays).map(id => ITEMS.forWord(id, 'basic'));
      await QUIZ.run(root, { title: '🌙 Cierre · palabras de hoy, sin ayuda', items, game: true,
        onAnswer: (it, ok, k, conf) => { SRS.answer(it.id, ok); if (!ok) s.failed.push({ id: it.id, conf }); S.save(); } });
    }
    // Focus Training: solo las falladas hoy; primero las que fallaste estando seguro.
    const failed = U.uniq(s.failed.sort((a, b) => (b.conf === 'seguro') - (a.conf === 'seguro')).map(f => f.id)).filter(id => SRS.rec(id));
    if (failed.length) {
      const items = failed.slice(0, 10).map(id => ITEMS.forWord(id, 'basic'));
      await QUIZ.run(root, { title: '🎯 Focus Training', items, retryWrong: true, onAnswer: (it, ok) => { SRS.answer(it.id, ok); S.save(); } });
    }
    const tomorrow = U.addDays(t, 1);
    const dueTomorrow = Object.values(S.state.words).filter(r => r.due <= tomorrow).length;
    const errs = S.state.saber.errors.filter(e => e.date === t);
    await LEARN.info(root, '🌙 Sesión terminada',
      `${todays.length ? `Hoy aprendiste ${todays.length} palabras. ` : ''}Mañana tendrás unos ${dueTomorrow} repasos.` +
      `${errs.length ? `<br>Anotaste ${errs.length} errores en tu cuaderno.` : ''}` +
      `<br><br>💤 Antes de dormir: haz un repaso de 2 minutos desde “Repaso libre”. Dormir después de practicar ayuda a fijar lo aprendido.`);
  }

  return { BLOCKS, plan, runBlock, sess, phase };
})();

/* ==========================================================================
   Lecturas diarias (bloque 5): textos del género de la prueba, nunca cuentos.
   ========================================================================== */
window.LECT = (function () {
  const list = () => TOMDATA.lecturas.filter(l => VALID.valid(l) && (l.desde || '') <= U.today());
  function readyOne() {
    const puente = S.state.settings.lecturaPuente;
    return list().filter(l => (puente || !l.puente) && !S.state.lecturas.done[l.id] && VALID.ready(l).ok)[0] || null;
  }
  async function run(root, l) {
    const ex = Object.assign({ part: 'L' }, l);
    root.innerHTML = `<div class="panel"><div class="tag">Lectura · ${U.esc(l.genero)}</div><h2>${U.esc(l.titulo)}</h2>
      <p class="small">Toca una palabra que no conozcas para marcarla.</p><div class="reading" data-text></div><div class="qarea"></div></div>`;
    SABER.renderText(root, ex, {}, 0, null);
    const items = l.preguntas.map((p, k) => ({ prompt: `<div class="q-sent"><b>${k + 1}.</b> ${U.esc(p.q)}</div>`, options: p.options.map(U.esc), answer: p.answer, raw: p,
      explain: `<span class="tipo">${U.esc(SABER.TIPO[p.tipo] || p.tipo || '')}</span> ${U.esc(p.explica || '')}` }));
    const r = await QUIZ.run(root.querySelector('.qarea'), { title: 'Preguntas', items, game: true,
      onAnswer: (it, ok) => { SABER.renderText(root, ex, {}, 0, it.raw.pista); if (!ok) S.state.saber.errors.push({ date: U.today(), part: 'Lectura', tipo: it.raw.tipo, tema: l.genero, item: it.raw.q.slice(0, 90), correcta: it.raw.options[it.raw.answer] }); } });
    S.state.lecturas.done[l.id] = U.today();
    S.save();
    return r;
  }
  async function sessionBlock(root) {
    const l = readyOne();
    if (!l) return LEARN.info(root, '📖 Lectura', 'Hoy no hay una lectura lista con tu vocabulario. Mañana tendrás más palabras habilitadas.');
    const r = await run(root, l);
    await QUIZ.results(root, r, { title: 'Lectura' });
  }
  return { list, readyOne, run, sessionBlock };
})();
