/* ==========================================================================
   learn.js — Aprender antes de evaluar.
   Ciclo de la palabra (plan): encuentro 1 = tarjeta; encuentro 2 = prueba con
   apoyo al terminar el bloque. El encuentro 3 (sin apoyo) ocurre en el cierre
   de la sesión, unos 20 minutos después, y el 4 al día siguiente.
   Bloques de 5 + mini-bloque de 2. Máximo 7 palabras nuevas por día, según
   la compuerta de carga (srs.js → gate).
   ========================================================================== */
window.LEARN = (function () {
  const HINT = { 'cognado': '🔗 Cognado', 'falso amigo': '⚠️ Falso amigo', 'palabra clave': '🔑 Palabra clave', 'familia': '🌳 Familia de palabras', 'patrón': '🧩 Patrón', 'imagen': '🖼️ Imagínalo', 'literal': '🔍 Palabra por palabra' };

  function packOpen(pack) {
    const p = TOMDATA.packs[pack];
    if (!p) return false;
    return p.desde <= U.today() || !!S.state.settings.packsManual[pack];
  }

  /** Elige las próximas palabras nuevas: primero la cola (máx. 2), luego el pack en orden. */
  function pickNew(n) {
    const out = [];
    const learnedRecent = id => { const r = SRS.rec(id); return r && r.learned && U.diffDays(r.learned, U.today()) < 7; };
    const confusedNow = w => (w.confus || []).some(c => {
      const other = TOMDATA.vocab.find(x => x.en === c);
      return other && (learnedRecent(other.id) || out.includes(other.id));
    });
    const queue = S.state.queue.filter(id => LX.get(id) && !SRS.rec(id));
    out.push(...queue.slice(0, Math.min(2, n)));
    for (const w of TOMDATA.vocab) {
      if (out.length >= n) break;
      if (w.diag || w.viaGramatica || SRS.rec(w.id) || out.includes(w.id)) continue;
      if (!packOpen(w.pack)) continue;
      if (confusedNow(w)) continue;
      out.push(w.id);
    }
    // si el pack se acabó, se completan con la cola
    for (const id of queue) { if (out.length >= n) break; if (!out.includes(id)) out.push(id); }
    return out;
  }

  /** HTML de una tarjeta. */
  function cardHTML(w, compact) {
    const irr = w.type === 'irregular'
      ? `<table class="irr"><tr><th>Base</th><th>Pasado</th><th>Participio</th></tr><tr><td>${U.esc(w.en)}</td><td>${U.esc(w.past)}</td><td>${U.esc(w.pp)}</td></tr></table>` : '';
    const ex = w.ex ? `<div class="card-ex"><div>${U.highlight(w.ex, w.type === 'irregular' ? [w.en, w.past, w.pp].join(' / ') : w.en)}</div><div class="card-exes">${U.esc(w.exEs || '')}</div></div>` : '';
    const hint = w.hint ? `<div class="card-hint"><b>${HINT[w.hint.t] || '💡 Pista'}:</b> ${U.esc(w.hint.x)}</div>` : '';
    return `<div class="card ${compact ? 'card-compact' : ''}">
      <div class="card-emoji" aria-hidden="true">${w.emoji || '📘'}</div>
      <div class="card-word">${U.esc(w.show || w.en)} ${U.hasVoice() ? `<button class="btn-icon card-say" aria-label="Escuchar">🔊</button>` : ''}</div>
      <div class="card-pos">${U.esc(w.pos || '')}</div>
      ${irr}
      <div class="card-es">${U.esc(w.es)}</div>
      ${ex}${hint}
      ${w.type === 'chunk' && w.ctx ? `<div class="card-ctx">Se usa para responder a: <i>${U.esc(w.ctx)}</i></div>` : ''}
    </div>`;
  }

  /** Muestra una tarjeta y espera "Continuar" o "Ya la conozco". */
  function showCard(root, w, idx, total) {
    return new Promise(resolve => {
      root.innerHTML = `<div class="learn">
        <div class="learn-top">Palabra nueva ${idx}/${total}</div>
        ${cardHTML(w)}
        <div class="row">
          <button class="btn btn-ghost known">✋ Ya la conozco</button>
          <button class="btn next">Continuar ▶</button>
        </div></div>`;
      const say = () => U.speak(w.type === 'irregular' ? `${w.en}, ${w.past}, ${w.pp}` : w.en);
      const b = root.querySelector('.card-say');
      if (b) b.onclick = say;
      setTimeout(say, 300);
      root.querySelector('.next').onclick = () => resolve('next');
      root.querySelector('.known').onclick = () => resolve('known');
    });
  }

  /**
   * Bloque de aprendizaje completo: tarjetas + prueba con apoyo.
   * Devuelve los ids enseñados (los marcados "Ya la conozco" no cuentan).
   */
  async function runBlock(root, ids) {
    const taught = [];
    for (let k = 0; k < ids.length; k++) {
      const w = LX.get(ids[k]);
      const res = await showCard(root, w, k + 1, ids.length);
      if (res === 'known') { SRS.markKnown(w.id); GAME.addXP(2); }
      else taught.push(w.id);
      S.save();
    }
    if (!taught.length) return taught;
    // Encuentro 2: prueba con apoyo (la tarjeta se puede ver). Se repite lo fallado hasta acertar.
    const items = U.shuffle(taught).map(id => {
      const it = ITEMS.forWord(id, 'basic');
      it.help = cardHTML(LX.get(id), true);
      return it;
    });
    await QUIZ.run(root, { title: 'Prueba con apoyo', items, retryWrong: true, game: true });
    taught.forEach(id => { SRS.teach(id); GAME.addXP(5); });
    S.save();
    return taught;
  }

  /** Bloque "Aprender" de la sesión diaria: 5 + 2 según la compuerta. */
  async function sessionBlock(root) {
    const g = SRS.gate();
    if (g.n === 0) {
      await info(root, '🛑 Hoy no hay palabras nuevas', `Tienes ${g.reds} palabras en rojo y ${g.overdue} repasos atrasados. Hoy toca consolidar: cuando bajen, vuelven las palabras nuevas. Tu memoria lo agradece.`);
      return [];
    }
    const first = pickNew(Math.min(5, g.n));
    if (!first.length) {
      await info(root, '✨ No hay palabras nuevas disponibles', 'Ya viste todas las palabras de los packs abiertos. El siguiente pack se abre según el calendario.');
      return [];
    }
    let taught = await runBlock(root, first);
    if (g.n > 5) {
      const more = pickNew(Math.max(0, 7 - taught.length));
      if (more.length) taught = taught.concat(await runBlock(root, more.slice(0, 7 - taught.length)));
    }
    return taught;
  }

  function info(root, title, text) {
    return new Promise(r => {
      root.innerHTML = `<div class="panel"><h2>${title}</h2><p>${text}</p><button class="btn btn-next">Continuar ▶</button></div>`;
      root.querySelector('.btn').onclick = r;
    });
  }

  return { pickNew, cardHTML, showCard, runBlock, sessionBlock, packOpen, info };
})();
