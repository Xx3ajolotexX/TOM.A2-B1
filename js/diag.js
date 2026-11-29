/* ==========================================================================
   diag.js — Diagnóstico de vocabulario (Fase 0).
   Mide qué palabras básicas (núcleo A1) y de TOM ya conoce el estudiante.
   Por cada categoría toma 5 palabras al azar:
     4 o 5 aciertos → el resto de la categoría se da por conocida (se verifica luego)
     menos de 4     → se evalúan todas las de la categoría; las falladas se enseñan
   Es la única parte de la app que pregunta palabras no enseñadas: sirve para
   saber desde dónde empezar y no cuenta como evaluación.
   ========================================================================== */
window.DIAG = (function () {
  const ROUND = 20;

  function init() {
    if (S.state.diag) return S.state.diag;
    const cats = {};
    for (const w of TOMDATA.vocab) {
      if (!w.diag) continue;
      (cats[w.cat] = cats[w.cat] || { ids: [], pending: [], answered: {}, status: 'sample' }).ids.push(w.id);
    }
    for (const c of Object.values(cats)) c.pending = U.sample(c.ids, Math.min(5, c.ids.length));
    S.state.diag = { cats, done: false, started: U.today() };
    S.save();
    return S.state.diag;
  }

  function progress() {
    const d = S.state.diag;
    if (!d) return { done: false, pct: 0, left: null };
    const cs = Object.values(d.cats);
    const fin = cs.filter(c => c.status === 'done').length;
    const left = cs.reduce((a, c) => a + c.pending.length, 0);
    return { done: d.done, pct: Math.round(100 * fin / cs.length), left, cats: cs.length, fin };
  }

  /** Próximas preguntas: intercala categorías (nunca 20 seguidas del mismo tema). */
  function nextItems() {
    const d = init();
    const lists = Object.entries(d.cats).filter(([, c]) => c.pending.length).map(([k, c]) => ({ k, ids: c.pending.slice() }));
    const out = [];
    while (out.length < ROUND && lists.some(l => l.ids.length)) {
      for (const l of U.shuffle(lists)) { if (l.ids.length && out.length < ROUND) out.push({ cat: l.k, id: l.ids.shift() }); }
    }
    return out;
  }

  function record(cat, id, ok) {
    const c = S.state.diag.cats[cat];
    c.pending = c.pending.filter(x => x !== id);
    c.answered[id] = ok;
    SRS.diagResult(id, ok, false);
    if (c.status === 'sample' && !c.pending.length) {
      const hits = Object.values(c.answered).filter(Boolean).length;
      const tested = Object.keys(c.answered).length;
      if (hits >= Math.min(4, tested)) {
        c.ids.filter(x => !(x in c.answered)).forEach(x => SRS.diagResult(x, true, true));
        c.status = 'done';
      } else {
        c.status = 'full';
        c.pending = c.ids.filter(x => !(x in c.answered));
        if (!c.pending.length) c.status = 'done';
      }
    } else if (c.status === 'full' && !c.pending.length) c.status = 'done';
    S.state.diag.done = Object.values(S.state.diag.cats).every(x => x.status === 'done');
  }

  /** Una ronda de diagnóstico (sin tiempo, con botón "No la sé" para no adivinar). */
  async function round(root) {
    const list = nextItems();
    if (!list.length) { S.state.diag.done = true; S.save(); return null; }
    const items = list.map(x => {
      const it = ITEMS.forWord(x.id, 'diag');
      it.cat = x.cat;
      if (it.audio) it.autoAudio = false;
      return it;
    });
    const r = await QUIZ.run(root, {
      title: 'Diagnóstico · ¿ya conoces estas palabras?', items, dontKnow: true,
      onAnswer: (it, ok) => { record(it.cat, it.id, ok); S.save(); }
    });
    S.save();
    return r;
  }

  return { init, progress, round };
})();
