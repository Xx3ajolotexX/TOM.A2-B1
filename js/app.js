/* ==========================================================================
   app.js — Pantallas y navegación.
   Cada "flujo" (una sesión, un ejercicio) se dibuja en su propio contenedor:
   si el estudiante cambia de pantalla a mitad de camino, el flujo viejo queda
   desconectado y no puede sobrescribir la pantalla nueva.
   ========================================================================== */
window.APP = (function () {
  let view;
  const $ = s => document.querySelector(s);
  const T = () => U.today();

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  function header() {
    const L = GAME.level(), G = S.state.game;
    $('#hud').innerHTML = `<span title="Nivel">${L.icon} ${L.name}</span><span title="Racha diaria">🔥${G.streak}</span><span title="Monedas">🪙${G.coins}</span><span title="Runas">🔷${G.runes}</span><span title="Experiencia">✨${G.xp}</span>`;
  }

  function fresh() { const d = document.createElement('div'); view.innerHTML = ''; view.appendChild(d); window.scrollTo(0, 0); return d; }
  /** Corre un flujo y, si sigue en pantalla al terminar, vuelve a la pantalla indicada. */
  async function flow(fn, back) {
    const root = fresh();
    document.body.classList.add('in-flow');
    try { await fn(root); } catch (e) { console.error(e); root.innerHTML = `<div class="panel"><h2>Algo falló</h2><p class="small">${U.esc(e.message)}</p></div>`; }
    S.save();
    document.body.classList.remove('in-flow');
    if (root.isConnected) go(back || 'home');
  }

  // ---------------------------------------------------------------- INICIO
  function home() {
    const root = fresh();
    const d = T(), ph = SESSION.phase(d), plan = SESSION.plan(d), s = SESSION.sess(d);
    const c = SRS.counts(), dp = DIAG.progress();
    const nextB = plan.find(b => !s.done[b]);
    const toApr = U.diffDays(d, (TOMCONFIG.metas || {}).vocab || '2027-04-30');
    const toJun = U.diffDays(d, (TOMCONFIG.metas || {}).fin || '2027-06-30');
    const hour = new Date().getHours();
    const tot = Math.max(1, c.rojo + c.amarillo + c.verde);
    root.innerHTML = `
      ${S.ok ? '' : '<div class="warn">⚠️ Este navegador no deja guardar el progreso. Lo que hagas se perderá al cerrar.</div>'}
      <div class="panel hero">
        <div class="tag">Fase ${ph} · ${U.esc(U.longDate(d))}</div>
        <h1>Trials of Mastery</h1><div class="sub">Saber 11 · English</div>
        <div class="mastery"><div class="m-r" style="width:${100 * c.rojo / tot}%"></div><div class="m-y" style="width:${100 * c.amarillo / tot}%"></div><div class="m-g" style="width:${100 * c.verde / tot}%"></div></div>
        <div class="legend"><span>🟥 ${c.rojo}</span><span>🟨 ${c.amarillo}</span><span>🟩 ${c.verde}</span></div>
        <div class="countdown"><span><b>${Math.max(0, toApr)}</b> días a la meta de vocabulario (30 abr)</span><span><b>${Math.max(0, toJun)}</b> días al final (30 jun)</span></div>
      </div>
      <div class="panel">
        <h2>Sesión de hoy</h2>
        <ol class="blocks">${plan.map(b => `<li class="${s.done[b] ? 'done' : b === nextB ? 'next' : ''}">${SESSION.BLOCKS[b].icon} ${SESSION.BLOCKS[b].name} <span class="small">${SESSION.BLOCKS[b].min} min</span></li>`).join('')}</ol>
        ${nextB ? `<button class="btn btn-big go-session">${Object.keys(s.done).length ? 'Continuar' : 'Empezar'}: ${SESSION.BLOCKS[nextB].name} ▶</button>` : '<p class="ok">✔ Sesión completa. ¡Nos vemos mañana!</p>'}
      </div>
      ${!dp.done ? `<div class="panel"><h3>🧭 Diagnóstico: ${dp.pct} %</h3><p class="small">Rondas de 20 palabras básicas. Lo que ya sabes no se te enseña otra vez.</p><button class="btn btn-ghost diag">Hacer una ronda</button></div>` : ''}
      ${hour >= 20 ? `<div class="panel night"><h3>💤 Repaso antes de dormir</h3><p class="small">2 minutos de repaso ahora ayudan a consolidar lo de hoy mientras duermes.</p><button class="btn btn-ghost night-go">Repasar 2 minutos</button></div>` : ''}
      <div class="grid">
        <button class="tile" data-go="repaso">🔁<span>Repaso libre</span></button>
        <button class="tile" data-go="saber">🎯<span>Prueba Saber</span></button>
        <button class="tile" data-go="gramatica">📐<span>Gramática</span></button>
        <button class="tile" data-go="cuaderno">📒<span>Cuaderno de errores</span></button>
      </div>
      <p class="device">📱 Tu progreso se guarda solo en este dispositivo. Exporta una copia en Ajustes si cambias de celular.</p>`;
    const gs = root.querySelector('.go-session');
    if (gs) gs.onclick = () => flow(r => SESSION.runBlock(r, nextB), 'home');
    const dg = root.querySelector('.diag');
    if (dg) dg.onclick = () => flow(async r => { const x = await DIAG.round(r); if (x) await QUIZ.results(r, x, { title: 'Diagnóstico', extra: `<p class="small">Avance: ${DIAG.progress().pct} %</p>` }); });
    const ng = root.querySelector('.night-go');
    if (ng) ng.onclick = () => flow(r => freeReview(r, 6));
    root.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  }

  // ---------------------------------------------------------------- REPASO LIBRE
  async function freeReview(root, n) {
    let ids = SRS.dueList().slice(0, n || 10);
    if (!ids.length) ids = U.sample(Object.keys(S.state.words).filter(id => SRS.color(id) === 'amarillo'), n || 10);
    if (!ids.length) return LEARN.info(root, 'Repaso libre', 'Todavía no tienes palabras para repasar. Empieza tu sesión de hoy.');
    const L = GAME.level();
    const r = await QUIZ.run(root, { title: `Repaso libre · ${L.icon} ${L.name}`, items: ids.map(id => ITEMS.forWord(id, 'auto')), game: true, time: L.time, lives: L.lives,
      onAnswer: (it, ok) => { SRS.answer(it.id, ok); S.save(); } });
    await QUIZ.results(root, r, { title: 'Repaso libre' });
  }

  // ---------------------------------------------------------------- PRUEBA SABER
  function saber() {
    const root = fresh();
    const rows = SABER.PARTS.map(p => {
      const open = SABER.partOpen(p), all = SABER.exercises(p), ready = SABER.readyList(p);
      return `<button class="part ${open ? '' : 'locked'}" data-p="${p}"><b>Parte ${p}</b><span>${U.esc(VALID.SPEC[p].label.split('·')[1] || '')}</span>
        <span class="small">${open ? `${ready.length} listos · ${all.length} en el banco · ${SABER.doneCount(p)} hechos` : `🔒 se abre el ${U.esc(((TOMCONFIG.partes || {})[p]) || '')}`}</span></button>`;
    }).join('');
    const ent = S.state.saber.sims.filter(s => s.kind === 'entrada').length;
    root.innerHTML = `<div class="panel"><h2>🎯 Prueba Saber 11 · Inglés</h2>
      <p class="small">55 preguntas en 8 bloques. Cada ejercicio sigue la estructura exacta de su parte y solo usa palabras que ya aprendiste.</p>
      <div class="parts">${rows}</div></div>
      <div class="panel"><h3>📋 Simulacro de entrada</h3><p class="small">Las 55 preguntas del diagnóstico de la Fase 0. ${ent ? `Ya lo hiciste ${ent} vez(es).` : 'Todavía no lo has hecho.'}</p><button class="btn btn-ghost entrada">Hacer simulacro de entrada</button></div>
      <div class="panel"><h3>⚔️ Simulacro completo</h3><p class="small">Desde mayo: 55 preguntas con cronómetro y reporte por parte y por tema.</p><button class="btn btn-ghost full" ${SESSION.phase(T()) >= 3 ? '' : 'disabled'}>Simulacro completo</button></div>`;
    root.querySelectorAll('.part').forEach(b => b.onclick = () => partScreen(b.dataset.p));
    root.querySelector('.entrada').onclick = () => flow(r => SABER.entrada(r), 'saber');
    root.querySelector('.full').onclick = () => flow(r => {
      const list = SABER.PARTS.map(p => SABER.readyList(p)[0]).filter(Boolean);
      return list.length ? SABER.simulacro(r, list, { title: 'Simulacro completo', kind: 'completo' }) : LEARN.info(r, 'Simulacro', 'No hay suficientes ejercicios listos.');
    }, 'saber');
  }

  function partScreen(p) {
    const root = fresh();
    const open = SABER.partOpen(p);
    const list = SABER.exercises(p);
    root.innerHTML = `<div class="panel"><button class="btn-ghost back">◀ Volver</button><h2>${U.esc(VALID.SPEC[p].label)}</h2>
      <p class="instr">${U.esc(SABER.INSTR[p])}</p>
      ${open ? '' : `<p class="warn">Esta parte se abre el ${U.esc((TOMCONFIG.partes || {})[p] || '')}. Puedes activarla antes en Ajustes.</p>`}
      <div class="exlist">${list.map(e => { const rd = VALID.ready(e); const d = S.state.saber.done[e.id];
        return `<button class="ex ${rd.ok && open ? '' : 'locked'}" data-id="${U.esc(e.id)}" ${rd.ok && open ? '' : 'disabled'}><b>${U.esc(e.titulo)}</b>
          <span class="small">${rd.ok ? (d ? `Hecho ${d.length} vez(es) · último ${d[d.length - 1].score}/${d[d.length - 1].total}` : 'Listo') : '🔒 ' + U.esc(rd.why)}</span></button>`; }).join('') || '<p class="small">Todavía no hay ejercicios de esta parte en el banco.</p>'}</div></div>`;
    root.querySelector('.back').onclick = () => go('saber');
    root.querySelectorAll('.ex:not([disabled])').forEach(b => b.onclick = () => flow(async r => {
      const ex = TOMDATA.saber.find(e => e.id === b.dataset.id);
      const res = await SABER.run(r, ex, 'practice');
      await QUIZ.results(r, { correct: res.correct, total: res.total, results: [] }, { title: ex.titulo });
    }, 'saber'));
  }

  // ---------------------------------------------------------------- GRAMÁTICA
  function gramatica() {
    const root = fresh();
    const rows = GRAM.topics().map(t => {
      const s = GRAM.st(t.id), open = GRAM.open(t);
      const status = !open ? `🔒 desde ${t.desde}` : s.bDone ? `✔ práctica ${s.score || ''} · próximo repaso ${s.due || ''}` : s.aDone ? 'Lección vista · práctica pendiente' : 'Nuevo';
      return `<div class="topic ${open ? '' : 'locked'}"><b>${U.esc(t.titulo)}</b><div class="small">${U.esc(status)}</div>
        ${open ? `<div class="row"><button class="btn-small" data-a="${t.id}">Lección</button>${s.aDone ? `<button class="btn-small" data-b="${t.id}">Práctica Saber</button>` : ''}${s.bDone ? `<button class="btn-small" data-r="${t.id}">Repaso</button>` : ''}</div>` : ''}</div>`;
    }).join('');
    root.innerHTML = `<div class="panel"><h2>📐 Gramática</h2><p class="small">Cada tema: mini lección → observación → práctica en formato Saber (otro día) → repaso a los 1, 3, 7, 14 y 30 días.</p>${rows}</div>`;
    const T2 = id => TOMDATA.grammar.find(t => t.id === id);
    root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => flow(r => GRAM.runA(r, T2(b.dataset.a)), 'gramatica'));
    root.querySelectorAll('[data-b]').forEach(b => b.onclick = () => flow(r => GRAM.runB(r, T2(b.dataset.b)), 'gramatica'));
    root.querySelectorAll('[data-r]').forEach(b => b.onclick = () => flow(r => GRAM.runReview(r, T2(b.dataset.r), true), 'gramatica'));
  }

  // ---------------------------------------------------------------- CUADERNO DE ERRORES
  function cuaderno(filter) {
    const root = fresh();
    const errs = S.state.saber.errors.slice().reverse();
    const parts = U.uniq(errs.map(e => String(e.part)));
    const shown = filter ? errs.filter(e => String(e.part) === filter) : errs;
    const byTipo = {};
    errs.forEach(e => { const k = SABER.TIPO[e.tipo] || e.tipo || '—'; byTipo[k] = (byTipo[k] || 0) + 1; });
    const words = U.uniq(errs.filter(e => e.target && SRS.rec(e.target)).map(e => e.target));
    root.innerHTML = `<div class="panel"><h2>📒 Cuaderno de errores</h2>
      <p class="small">${errs.length} errores anotados. Lo que más fallas: ${Object.entries(byTipo).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${U.esc(k)} (${v})`).join(', ') || '—'}</p>
      <div class="chips"><button class="chip ${!filter ? 'on' : ''}" data-f="">Todos</button>${parts.map(p => `<button class="chip ${filter === p ? 'on' : ''}" data-f="${U.esc(p)}">${/^\d/.test(p) ? 'Parte ' + U.esc(p) : U.esc(p)}</button>`).join('')}</div>
      ${words.length ? `<button class="btn btn-ghost rev-words">Repasar ${words.length} palabras falladas</button>` : ''}
      <div class="errs">${shown.slice(0, 80).map(e => `<div class="err"><div class="tag">${/^\d/.test(String(e.part)) ? 'Parte ' + U.esc(e.part) : U.esc(e.part)} · ${U.esc(SABER.TIPO[e.tipo] || e.tipo || '')}${e.diag ? ' · entrada' : ''}</div>
        <div>${U.esc(e.item || '')}</div><div class="small">Correcta: <b>${U.esc(e.correcta || '')}</b>${e.tema ? ` · tema: ${U.esc(e.tema)}` : ''} · ${U.esc(e.date)}${e.conf === 'seguro' ? ' · 😎 fallada con seguridad' : ''}</div></div>`).join('') || '<p class="small">Sin errores todavía.</p>'}</div></div>`;
    root.querySelectorAll('.chip').forEach(b => b.onclick = () => cuaderno(b.dataset.f || null));
    const rw = root.querySelector('.rev-words');
    if (rw) rw.onclick = () => flow(async r => {
      const res = await QUIZ.run(r, { title: 'Repaso del cuaderno', items: words.slice(0, 10).map(id => ITEMS.forWord(id, 'auto')), retryWrong: true, onAnswer: (it, ok) => SRS.answer(it.id, ok) });
      await QUIZ.results(r, res, { title: 'Repaso del cuaderno' });
    }, 'cuaderno');
  }

  // ---------------------------------------------------------------- PROGRESO
  function progreso() {
    const root = fresh();
    const c = SRS.counts();
    const packs = Object.values(TOMDATA.packs);
    const byPack = packs.map(p => {
      const ws = TOMDATA.vocab.filter(w => w.pack === p.pack);
      const k = { rojo: 0, amarillo: 0, verde: 0, nada: 0 };
      ws.forEach(w => { const col = SRS.color(w.id); k[col || 'nada']++; });
      return `<tr><td>${U.esc(p.titulo)}</td><td>${ws.length}</td><td>🟥${k.rojo}</td><td>🟨${k.amarillo}</td><td>🟩${k.verde}</td><td>${k.nada}</td></tr>`;
    }).join('');
    const parts = SABER.PARTS.map(p => `<tr><td>Parte ${p}</td><td>${SABER.doneCount(p)}</td></tr>`).join('');
    const sims = S.state.saber.sims.slice(-6).reverse().map(s => `<tr><td>${U.esc(s.date)}</td><td>${U.esc(s.kind)}</td><td>${s.correct}/${s.total}</td></tr>`).join('');
    const L = GAME.level();
    root.innerHTML = `<div class="panel"><h2>📊 Progreso</h2>
      <p>${L.icon} <b>${L.name}</b> · ${L.green} palabras verdes${L.next ? ` · faltan ${L.next.min - L.green} para ${L.next.name}` : ''}</p>
      <p>🟥 ${c.rojo} rojas · 🟨 ${c.amarillo} amarillas · 🟩 ${c.verde} verdes · cola de aprendizaje: ${S.state.queue.length}</p>
      <h3>Vocabulario por pack</h3><table class="rep"><tr><th>Pack</th><th>Total</th><th></th><th></th><th></th><th>Sin ver</th></tr>${byPack}</table>
      <h3>Ejercicios hechos por parte</h3><table class="rep">${parts}</table>
      ${sims ? `<h3>Simulacros</h3><table class="rep">${sims}</table>` : ''}
      <p class="small">Racha más larga: ${S.state.game.best} días · Runas: ${S.state.game.runes}</p></div>`;
  }

  // ---------------------------------------------------------------- AJUSTES
  function ajustes() {
    const root = fresh();
    const st = S.state.settings;
    let fecha = ''; try { fecha = localStorage.getItem('tomSaber_fecha') || ''; } catch (e) { /* nada */ }
    root.innerHTML = `<div class="panel"><h2>⚙️ Ajustes</h2>
      <label class="sw"><input type="checkbox" id="puente" ${st.lecturaPuente ? 'checked' : ''}> Lecturas puente (versión corta en diciembre y enero)</label>
      <label class="sw"><input type="checkbox" id="conf" ${st.confianza ? 'checked' : ''}> Preguntar mi confianza antes de responder (Partes 3, 5, 5A y 6)</label>
      <label>Hora fija de mi sesión <input type="time" id="hora" value="${U.esc(st.hora)}"></label>
      <h3>Activar partes antes de tiempo</h3>
      <div class="chips">${SABER.PARTS.map(p => `<label class="chip"><input type="checkbox" data-part="${p}" ${st.partesManual[p] ? 'checked' : ''}> ${p}</label>`).join('')}</div>
      <h3>Copia del progreso</h3>
      <p class="small">El progreso se guarda solo en este dispositivo.</p>
      <div class="row"><button class="btn btn-ghost exp">Exportar copia</button><label class="btn btn-ghost">Importar copia<input type="file" id="imp" accept=".json" hidden></label></div>
      <h3>Para el profesor</h3>
      <label>Fecha de prueba (simula otro día) <input type="date" id="fecha" value="${U.esc(fecha)}"></label>
      <div class="row"><button class="btn btn-ghost rev">Revisión del contenido</button></div>
      <h3>Zona de peligro</h3>
      <button class="btn btn-danger reset">Borrar todo mi progreso</button></div>`;
    root.querySelector('#puente').onchange = e => { st.lecturaPuente = e.target.checked; S.save(); };
    root.querySelector('#conf').onchange = e => { st.confianza = e.target.checked; S.save(); };
    root.querySelector('#hora').onchange = e => { st.hora = e.target.value; S.save(); };
    root.querySelectorAll('[data-part]').forEach(b => b.onchange = () => { st.partesManual[b.dataset.part] = b.checked; S.save(); });
    root.querySelector('.exp').onclick = () => toast(S.exportFile() ? 'Copia descargada' : 'No se pudo exportar');
    root.querySelector('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { toast(S.importText(t) ? 'Progreso importado' : 'Archivo no válido'); go('home'); }); };
    root.querySelector('#fecha').onchange = e => { try { if (e.target.value) localStorage.setItem('tomSaber_fecha', e.target.value); else localStorage.removeItem('tomSaber_fecha'); } catch (x) { /* nada */ } toast('Fecha de prueba: ' + (e.target.value || 'hoy real')); };
    root.querySelector('.rev').onclick = () => go('revision');
    root.querySelector('.reset').onclick = () => { if (confirm('¿Seguro? Se borra todo tu progreso en este dispositivo.')) { S.reset(); toast('Progreso borrado'); go('home'); } };
  }

  // ---------------------------------------------------------------- REVISIÓN DEL PROFESOR
  function revision() {
    const root = fresh();
    const all = TOMDATA.saber.concat(TOMDATA.lecturas);
    const rows = all.map(e => {
      const v = VALID.results[e.id] || { errors: [], warnings: [] };
      const rd = VALID.ready(e);
      return `<div class="err"><div class="tag">${e.tipoContenido === 'lectura' ? 'Lectura' : 'Parte ' + U.esc(e.part)} · ${U.esc(e.estado || '')}${e.diagnostico ? ' · diagnóstico' : ''}</div><b>${U.esc(e.titulo || e.id)}</b>
        <div class="small">${U.esc(e.id)} · palabras: ${VALID.count(e.texto || '')} · ${rd.ok ? 'listo para este estudiante' : '🔒 ' + U.esc(rd.why)}</div>
        ${v.errors.map(x => `<div class="bad">✘ ${U.esc(x)}</div>`).join('')}${v.warnings.map(x => `<div class="warn small">⚠ ${U.esc(x)}</div>`).join('')}${!v.errors.length && !v.warnings.length ? '<div class="ok small">✔ Cumple la ficha técnica</div>' : ''}</div>`;
    }).join('');
    const packs = Object.values(TOMDATA.packs).map(p => `<tr><td>${U.esc(p.titulo)}</td><td>${p.count}</td><td>${U.esc(p.desde)}</td><td>${U.esc(p.estado || '')}</td></tr>`).join('');
    root.innerHTML = `<div class="panel"><button class="btn-ghost back">◀ Volver</button><h2>🧑‍🏫 Revisión del contenido</h2>
      <p class="small">Todo el contenido generado está “pendiente de revisión”. Para aprobarlo, cambia <code>estado</code> en el archivo de datos.</p>
      <h3>Packs de vocabulario</h3><table class="rep"><tr><th>Pack</th><th>Palabras</th><th>Desde</th><th>Estado</th></tr>${packs}</table>
      <p class="small">Temas de gramática: ${TOMDATA.grammar.length} · Ejercicios Saber: ${TOMDATA.saber.length} · Lecturas: ${TOMDATA.lecturas.length}</p>
      <h3>Ejercicios y lecturas</h3>${rows}</div>`;
    root.querySelector('.back').onclick = () => go('ajustes');
  }

  function session() { home(); }
  const SCREENS = { home, session, saber, gramatica, cuaderno, progreso, ajustes, revision, repaso: () => flow(r => freeReview(r, 10)) };

  function go(name) {
    document.querySelectorAll('.pop').forEach(p => p.remove());
    header();
    (SCREENS[name] || home)();
    document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.nav === name));
  }

  function start() {
    view = $('#view');
    S.load();
    LX.build();
    VALID.checkAll();
    GAME.setToast(toast);
    document.querySelectorAll('nav button').forEach(b => b.onclick = () => go(b.dataset.nav));
    go('home');
  }

  return { start, go, toast };
})();

document.addEventListener('DOMContentLoaded', APP.start);
