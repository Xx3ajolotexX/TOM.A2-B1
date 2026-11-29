/* ==========================================================================
   quiz.js — Motor de preguntas de selección múltiple.
   Lo usan el repaso, el diagnóstico, el cierre, la gramática y la prueba Saber.
   Siempre pregunta ANTES de mostrar la respuesta (práctica de recuperación) y
   da retroalimentación inmediata verde/roja con explicación.
   ========================================================================== */
window.QUIZ = (function () {
  /**
   * @param {HTMLElement} root
   * @param {object} cfg
   *   title, items: [{prompt, options, answer, explain?, audio?, autoAudio?, help?, reveal?, confidence?}],
   *   time (segundos para toda la ronda, o null), lives (o null), dontKnow (botón "No la sé"),
   *   onAnswer(item, correct, chosen, conf), retryWrong (repite las falladas al final, sin puntos),
   *   game (true: suma XP y monedas por rachas)
   * @returns Promise<{correct,total,results,ended}>
   */
  function run(root, cfg) {
    return new Promise(resolve => {
      const items = cfg.items.slice();
      let i = 0, correct = 0, lives = cfg.lives || null, streak = 0, ended = null;
      const results = [];
      const retry = [];
      let deadline = cfg.time ? Date.now() + cfg.time * 1000 : null;
      let timerId = null;

      root.innerHTML = `
        <div class="quiz">
          <div class="quiz-top">
            <div class="quiz-title">${U.esc(cfg.title || '')}</div>
            <div class="quiz-meta"><span class="q-count"></span>${lives ? '<span class="q-lives"></span>' : ''}<span class="q-streak"></span></div>
            ${deadline ? '<div class="timebar"><div class="timefill"></div></div>' : ''}
          </div>
          <div class="q-body"></div>
        </div>`;
      const $ = s => root.querySelector(s);

      function tick() {
        if (!deadline) return;
        const left = Math.max(0, deadline - Date.now());
        const fill = $('.timefill');
        if (fill) { fill.style.width = (100 * left / (cfg.time * 1000)) + '%'; fill.classList.toggle('low', left < 10000); }
        if (left <= 0) { ended = 'tiempo'; finish(); }
      }
      if (deadline) timerId = setInterval(tick, 250);

      function meta() {
        $('.q-count').textContent = `${Math.min(i + 1, items.length)}/${items.length}`;
        if (lives !== null && $('.q-lives')) $('.q-lives').textContent = '❤️'.repeat(Math.max(lives, 0)) + '🖤'.repeat(Math.max(0, (cfg.lives || 0) - lives));
        $('.q-streak').textContent = streak >= 2 ? `🔥 ${streak}` : '';
      }

      function show() {
        if (ended) return;
        if (i >= items.length) {
          if (cfg.retryWrong && retry.length) { items.push(...retry.splice(0).map(x => Object.assign({}, x, { isRetry: true }))); }
          else return finish();
        }
        const it = items[i];
        meta();
        const body = $('.q-body');
        body.innerHTML = `
          ${it.isRetry ? '<div class="tag tag-focus">Focus Training: otra vez</div>' : ''}
          <div class="q-prompt">${it.prompt}</div>
          ${it.audio ? `<button class="btn-icon q-play" aria-label="Escuchar">🔊</button>` : ''}
          ${it.help ? `<button class="btn-ghost q-help">👁 Ver tarjeta</button><div class="q-helpbox hidden">${it.help}</div>` : ''}
          <div class="q-options ${it.compact ? 'compact' : ''}">${it.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="opt-l">${U.LETTERS[k]}</span><span>${o}</span></button>`).join('')}
            ${cfg.dontKnow ? '<button class="opt opt-dk" data-k="-1"><span class="opt-l">?</span><span>No la sé</span></button>' : ''}</div>
          <div class="q-conf hidden"></div>
          <div class="q-feedback"></div>`;
        if (it.audio) {
          body.querySelector('.q-play').onclick = () => U.speak(it.audio);
          if (it.autoAudio) setTimeout(() => U.speak(it.audio), 250);
        }
        if (it.help) body.querySelector('.q-help').onclick = () => { body.querySelector('.q-helpbox').classList.toggle('hidden'); it.usedHelp = true; };
        body.querySelectorAll('.opt').forEach(b => b.onclick = () => choose(it, +b.dataset.k));
      }

      function choose(it, k) {
        const body = $('.q-body');
        if (it.confidence && cfg.confidence !== false && k >= 0 && !it._conf) {
          body.querySelectorAll('.opt').forEach(b => b.classList.toggle('picked', +b.dataset.k === k));
          const c = body.querySelector('.q-conf');
          c.classList.remove('hidden');
          c.innerHTML = `<div class="q-sub">¿Qué tan seguro estás?</div>
            <div class="conf-row"><button data-c="seguro">😎 Seguro</button><button data-c="creo">🙂 Creo</button><button data-c="adivino">🎲 Adivino</button></div>`;
          c.querySelectorAll('button').forEach(b => b.onclick = () => { it._conf = b.dataset.c; c.classList.add('hidden'); answer(it, k); });
          return;
        }
        answer(it, k);
      }

      function answer(it, k) {
        const body = $('.q-body');
        const ok = k === it.answer;
        body.querySelectorAll('.opt').forEach(b => {
          b.disabled = true;
          const kk = +b.dataset.k;
          if (kk === it.answer) b.classList.add('right');
          else if (kk === k) b.classList.add('wrong');
        });
        if (!it.isRetry) {
          results.push({ item: it, ok, chosen: k, conf: it._conf || null });
          if (ok) correct++;
        }
        if (ok) {
          streak++;
          if (cfg.game && !it.isRetry) GAME.onCorrect(streak);
        } else {
          streak = 0;
          if (lives !== null && !it.isRetry) lives--;
          if (cfg.retryWrong && !it.isRetry) retry.push(it);
          if (cfg.retryWrong && it.isRetry) retry.push(it); // hasta acertarla una vez
        }
        if (cfg.onAnswer && !it.isRetry) cfg.onAnswer(it, ok, k, it._conf || null);
        meta();
        const fb = body.querySelector('.q-feedback');
        const reveal = it.reveal ? `<div class="reveal">${U.esc(it.reveal)}</div>` : '';
        const confNote = !ok && it._conf === 'seguro' ? '<div class="small">Fallaste estando seguro: esta corrección se recuerda mejor. Irá primero al Focus Training.</div>' : '';
        fb.innerHTML = `<div class="fb ${ok ? 'fb-ok' : 'fb-bad'}">${ok ? '✔ ¡Correcto!' : '✘ No es esa.'}</div>${reveal}${it.explain ? `<div class="explain">${it.explain}</div>` : ''}${confNote}
          <button class="btn btn-next">Continuar ▶</button>`;
        const next = fb.querySelector('.btn-next');
        next.focus({ preventScroll: true });
        next.onclick = () => {
          if (lives !== null && lives <= 0) { ended = 'vidas'; return finish(); }
          i++; show();
        };
        fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      function finish() {
        if (timerId) clearInterval(timerId);
        timerId = null;
        resolve({ correct, total: results.length, planned: cfg.items.length, results, ended });
      }

      show();
    });
  }

  /** Pantalla de resultados (como en TOM). */
  function results(root, r, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      const pct = r.total ? Math.round(100 * r.correct / r.total) : 0;
      const msg = r.ended === 'tiempo' ? '⌛ Se acabó el tiempo.' : r.ended === 'vidas' ? '💔 Te quedaste sin energía.' : '';
      const reds = r.results.filter(x => !x.ok).map(x => x.item.reveal || x.item.label || '').filter(Boolean);
      root.innerHTML = `<div class="panel results">
        <h2>${U.esc(opts.title || 'Resultados')}</h2>
        ${msg ? `<p class="warn">${msg} Las preguntas que faltaron siguen pendientes.</p>` : ''}
        <div class="big-score">${r.correct}/${r.total}</div>
        <div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div>
        ${opts.extra || ''}
        ${reds.length ? `<p class="small">Para repasar: ${reds.map(U.esc).join(', ')}</p>` : ''}
        <button class="btn btn-next">${U.esc(opts.button || 'Continuar ▶')}</button></div>`;
      root.querySelector('.btn-next').onclick = resolve;
    });
  }

  return { run, results };
})();
