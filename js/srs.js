/* ==========================================================================
   srs.js — Repetición espaciada (cajas de Leitner).
   Intervalos: caja 0 → hoy, 1 → 1 día, 2 → 2, 3 → 4, 4 → 7, 5 → 14, 6 → 30.
   Reglas (plan, sección "Sistema de enseñanza"):
   - Un acierto SIN apoyo sube una caja; solo se sube UNA caja por día.
   - Un error devuelve la palabra a la caja 0 y la programa para hoy.
   - Rojo = caja 0 · Amarillo = cajas 1-3 (o 4+ sin 3 días distintos) ·
     Verde = caja 4+ con aciertos en 3 o más días distintos.
   Registro de cada palabra en S.state.words[id]:
     { box, due, lastUp, hits:[fechas], fails, src, learned, verify, assumed }
     src: 'teach' (enseñada con tarjeta) · 'known' (botón "Ya la conozco") ·
          'diag' (acertada en el diagnóstico) · 'assumed' (categoría aprobada en
          el diagnóstico, todavía sin verificar una por una)
   ========================================================================== */
window.SRS = (function () {
  const INT = [0, 1, 2, 4, 7, 14, 30];
  const W = () => S.state.words;
  const rec = id => W()[id] || null;

  /** Palabra enseñada hoy con tarjeta y prueba con apoyo (encuentros 1 y 2). */
  function teach(id) {
    const t = U.today();
    W()[id] = { box: 0, due: t, lastUp: null, hits: [], fails: 0, src: 'teach', learned: t };
    S.state.queue = S.state.queue.filter(q => q !== id);
  }

  /** Botón "Ya la conozco": entra en caja 2, pero se verifica mañana. */
  function markKnown(id) {
    const t = U.today();
    W()[id] = { box: 2, due: U.addDays(t, 1), lastUp: t, hits: [], fails: 0, src: 'known', learned: t, verify: true };
    S.state.queue = S.state.queue.filter(q => q !== id);
  }

  /** Resultado del diagnóstico. ok=true: acertó; assumed=true: categoría aprobada sin probar esta palabra. */
  function diagResult(id, ok, assumed) {
    const t = U.today();
    if (assumed) {
      // Se reparte el primer repaso entre 7 y 40 días para no saturar diciembre.
      W()[id] = { box: 4, due: U.addDays(t, U.randInt(7, 40)), lastUp: t, hits: [], fails: 0, src: 'assumed', assumed: true };
    } else if (ok) {
      W()[id] = { box: 4, due: U.addDays(t, U.randInt(5, 30)), lastUp: t, hits: [t], fails: 0, src: 'diag' };
    } else if (!S.state.queue.includes(id)) {
      S.state.queue.push(id); // se enseñará con tarjeta
    }
  }

  /**
   * Registra una respuesta.
   * @param {boolean} correct
   * @param {object} opt { supported: true si tenía la tarjeta a la vista (no cuenta para subir de caja) }
   */
  function answer(id, correct, opt) {
    opt = opt || {};
    const r = rec(id);
    if (!r || opt.supported) return;
    const t = U.today();
    if (correct) {
      r.verify = false;
      r.assumed = false;
      if (r.lastUp !== t) { r.box = Math.min(r.box + 1, INT.length - 1); r.lastUp = t; }
      r.due = U.addDays(t, INT[r.box]);
      if (!r.hits.includes(t)) r.hits.push(t);
      if (r.hits.length > 12) r.hits = r.hits.slice(-12);
    } else {
      r.box = 0;
      r.due = t;
      r.fails = (r.fails || 0) + 1;
      r.lastFail = t;
      r.verify = false;
      // Si era una palabra supuesta (diagnóstico) o marcada como conocida, ahora se enseña con tarjeta.
      if (r.src === 'assumed' || r.src === 'known' || r.src === 'diag') {
        delete W()[id];
        if (!S.state.queue.includes(id)) S.state.queue.unshift(id);
      }
    }
  }

  function distinctHits(r) { return r ? new Set(r.hits).size : 0; }

  /** Color de dominio: 'rojo' | 'amarillo' | 'verde' | null (sin registro). */
  function color(id) {
    const r = rec(id);
    if (!r) return null;
    if (r.box === 0) return 'rojo';
    if (r.box >= 4 && (distinctHits(r) >= 3 || r.src === 'assumed' || r.src === 'diag')) return 'verde';
    return 'amarillo';
  }

  /** Palabras vencidas hoy, ordenadas por prioridad: rojas primero, luego las más atrasadas. */
  function dueList() {
    const t = U.today();
    const items = [];
    for (const [id, r] of Object.entries(W())) {
      if (r.due > t) continue;
      if (r.learned === t && r.box === 0) continue; // las de hoy se repasan en el cierre
      const basic = r.src === 'assumed' || r.src === 'diag';
      const pri = (r.box === 0 ? 0 : 1) + (basic ? 2 : 0);
      items.push({ id, pri, late: U.diffDays(r.due, t) });
    }
    items.sort((a, b) => a.pri - b.pri || b.late - a.late);
    return items.map(x => x.id);
  }

  /** Compuerta de carga: cuántas palabras nuevas se enseñan hoy (7, 5 o 0). */
  function gate() {
    const t = U.today();
    let reds = 0, overdue = 0;
    for (const r of Object.values(W())) {
      if (r.src === 'assumed' || r.src === 'diag') continue; // el núcleo no frena lo nuevo
      if (r.box === 0 && r.learned !== t) reds++;
      if (r.due < t) overdue++;
    }
    if (reds >= 20 || overdue >= 70) return { n: 0, reds, overdue };
    if (reds >= 10 || overdue >= 40) return { n: 5, reds, overdue };
    return { n: 7, reds, overdue };
  }

  function counts() {
    const c = { rojo: 0, amarillo: 0, verde: 0 };
    for (const id of Object.keys(W())) { const k = color(id); if (k) c[k]++; }
    return c;
  }

  return { INT, rec, teach, markKnown, diagResult, answer, color, dueList, gate, counts, distinctHits };
})();
