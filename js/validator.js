/* ==========================================================================
   validator.js — Revisa cada ejercicio contra la ficha técnica de su parte
   (plan, sección "Fichas técnicas") y contra el vocabulario enseñado.

   Dos momentos:
   1. check(ex): al cargar la app. Si hay errores, el ejercicio NO se muestra y
      aparece en la pantalla "Revisión del profesor".
   2. ready(ex): antes de mostrarlo al estudiante. Exige que el texto tenga al
      menos 95 % de palabras conocidas y que las opciones estén habilitadas.
   ========================================================================== */
window.VALID = (function () {
  // Ficha técnica de cada parte (ver plan).
  const SPEC = {
    '1':  { items: 5,  opts: 8, label: 'Parte 1 · Definiciones' },
    '2':  { items: 7,  opts: 3, label: 'Parte 2 · Avisos', aviso: [2, 12] },
    '3':  { items: 6,  opts: 3, label: 'Parte 3 · Conversaciones', dice: [2, 10], resp: [1, 5] },
    '4':  { items: 8,  opts: 3, label: 'Parte 4 · Biografía con huecos', words: [85, 125], paras: [2, 4], gaps: true },
    '5':  { items: 7,  opts: 3, label: 'Parte 5 · Línea de tiempo', words: [200, 260], entries: 5 },
    '5A': { items: 7,  opts: 3, label: 'Parte 5A · Artículo informativo', words: [210, 270], paras: [4, 4] },
    '6':  { items: 5,  opts: 4, label: 'Parte 6 · Relato en primera persona', words: [250, 310], paras: [5, 5], noExample: true },
    '7':  { items: 10, opts: 4, label: 'Parte 7 · Consejos con huecos', words: [110, 140], gaps: true }
  };
  const PARTS = ['1', '2', '3', '4', '5', '5A', '6', '7'];
  const count = s => (String(s).replace(/\(\d+\)/g, ' ').replace(/(\d)(st|nd|rd|th)\b/g, '$1').match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []).length;
  const paras = s => String(s).split(/\n\s*\n/).filter(p => p.trim());

  /** Todo el texto que el estudiante debe leer en un ejercicio (para la cobertura). */
  function readingText(ex) {
    const t = [['2', '3'].includes(ex.part) ? '' : (ex.titulo || '')]; // P2/P3 no tienen título en la prueba
    if (ex.texto) t.push(ex.texto.replace(/\(\d+\)/g, ' '));
    if (ex.part === '1') { (ex.items || []).forEach(i => t.push(i.texto)); if (ex.ejemplo) t.push(ex.ejemplo.texto); }
    if (ex.part === '2') { (ex.items || []).forEach(i => t.push(i.aviso)); if (ex.ejemplo) t.push(ex.ejemplo.aviso); }
    if (ex.part === '3') { (ex.items || []).forEach(i => t.push(i.dice)); if (ex.ejemplo) t.push(ex.ejemplo.dice); }
    if (['5', '5A', '6'].includes(ex.part)) { (ex.items || []).forEach(i => t.push(i.q)); }
    if (ex.preguntas) ex.preguntas.forEach(p => t.push(p.q));
    return t.join('\n');
  }
  /** Textos de las opciones (deben estar habilitadas). */
  function optionTexts(ex) {
    if (ex.part === '1') return ex.palabras || [];
    const all = [];
    (ex.items || ex.preguntas || []).forEach(i => (i.options || []).forEach(o => all.push(o)));
    if (ex.ejemplo && ex.ejemplo.options) ex.ejemplo.options.forEach(o => all.push(o));
    return all;
  }

  /** Validación estática de la forma (ficha técnica) y del léxico. Devuelve { errors, warnings }. */
  function check(ex) {
    const e = [], w = [];
    const spec = SPEC[ex.part];
    if (ex.tipoContenido === 'lectura') return checkLectura(ex);
    if (!spec) return { errors: ['Parte desconocida: ' + ex.part], warnings: [] };
    const items = ex.items || [];
    if (items.length !== spec.items) e.push(`Debe tener ${spec.items} ítems y tiene ${items.length}.`);
    if (!ex.ejemplo && !spec.noExample) e.push('Falta el ejemplo resuelto (0).'); // la Parte 6 no tiene ejemplo en la prueba

    if (ex.part === '1') {
      const p = ex.palabras || [];
      if (p.length !== 8) e.push(`La lista debe tener 8 palabras (A-H) y tiene ${p.length}.`);
      const sorted = p.slice().sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
      if (p.join('|') !== sorted.join('|')) e.push('Las palabras deben ir en orden alfabético.');
      const used = new Set(items.map(i => i.answer).concat(ex.ejemplo ? [ex.ejemplo.answer] : []));
      if (used.size !== 6) e.push('Deben usarse 6 letras distintas (5 ítems + ejemplo) y sobrar 2.');
      items.concat(ex.ejemplo ? [ex.ejemplo] : []).forEach((i, k) => {
        const n = count(i.texto);
        if (n < 6 || n > 16) w.push(`Descripción ${k + 1}: ${n} palabras (ficha: 8-15).`);
        if (!U.LETTERS.slice(0, 8).includes(i.answer)) e.push(`Descripción ${k + 1}: la respuesta debe ser una letra A-H.`);
      });
    } else {
      items.forEach((i, k) => {
        if (!i.options || i.options.length !== spec.opts) e.push(`Ítem ${k + 1}: debe tener ${spec.opts} opciones.`);
        else if (new Set(i.options.map(o => o.toLowerCase())).size !== i.options.length) e.push(`Ítem ${k + 1}: opciones repetidas.`);
        if (!(i.answer >= 0 && i.answer < spec.opts)) e.push(`Ítem ${k + 1}: respuesta fuera de rango.`);
        if (spec.aviso) { const n = count(i.aviso); if (n < spec.aviso[0] || n > spec.aviso[1]) w.push(`Aviso ${k + 1}: ${n} palabras (ficha: 3-10).`); }
        if (spec.dice) { const n = count(i.dice); if (n < spec.dice[0] || n > spec.dice[1]) w.push(`Enunciado ${k + 1}: ${n} palabras (ficha: 3-9).`); }
        if (spec.resp) i.options.forEach(o => { const n = count(o); if (n < spec.resp[0] || n > spec.resp[1]) w.push(`Ítem ${k + 1}: respuesta de ${n} palabras (ficha: 1-4).`); });
        if (['5', '5A', '6'].includes(ex.part)) {
          if (!i.tipo) w.push(`Pregunta ${k + 1}: falta el tipo (literal, paráfrasis, inferencial, global).`);
          if (i.pista && ex.texto && !ex.texto.includes(i.pista)) e.push(`Pregunta ${k + 1}: la pista no aparece tal cual en el texto.`);
        }
      });
      // Reparto de claves: no más de 3 iguales seguidas
      let run = 1;
      for (let k = 1; k < items.length; k++) { run = items[k].answer === items[k - 1].answer ? run + 1 : 1; if (run > 3) { w.push('Más de 3 respuestas seguidas con la misma letra.'); break; } }
    }
    if (spec.words) {
      const n = count(ex.texto || '');
      if (n < spec.words[0] || n > spec.words[1]) e.push(`El texto tiene ${n} palabras; la ficha pide ${spec.words[0]}-${spec.words[1]}.`);
    }
    if (spec.paras) {
      const n = paras(ex.texto || '').length;
      if (n < spec.paras[0] || n > spec.paras[1]) e.push(`El texto tiene ${n} párrafos; la ficha pide ${spec.paras[0] === spec.paras[1] ? spec.paras[0] : spec.paras.join('-')}.`);
    }
    if (spec.entries) {
      const n = (ex.texto || '').split('\n').filter(l => /^\s*\d{4}\s*:/.test(l)).length;
      if (n < spec.entries) e.push(`La línea de tiempo tiene ${n} entradas “AÑO:”; la ficha pide 5-6.`);
    }
    if (spec.gaps) {
      for (let k = 0; k <= spec.items; k++) if (!(ex.texto || '').includes(`(${k})`)) e.push(`Falta el hueco (${k}) en el texto.`);
    }
    if (ex.part === '6') {
      const first = ((ex.texto || '').match(/\b(I|my|me)\b/g) || []).length;
      if (first < 8) w.push('El texto no parece estar en primera persona.');
    }
    // Léxico: toda palabra debe existir en algún pack, en el núcleo o en las glosas.
    const miss = LX.unmatched(readingText(ex) + '\n' + optionTexts(ex).join('\n'), ex.names, ex.glosses);
    if (miss.length) (ex.diagnostico ? w : e).push('Palabras fuera de las listas (agrégalas a un pack o a glosas): ' + miss.join(', '));
    return { errors: e, warnings: w };
  }

  function checkLectura(ex) {
    const e = [], w = [];
    if (!ex.texto) e.push('Falta el texto.');
    if (!ex.genero) w.push('Falta el género (biografía, línea de tiempo, artículo, relato, consejos, avisos).');
    (ex.preguntas || []).forEach((p, k) => {
      if (!p.options || p.options.length !== 3) e.push(`Pregunta ${k + 1}: debe tener 3 opciones.`);
      if (p.pista && !ex.texto.includes(p.pista)) e.push(`Pregunta ${k + 1}: la pista no aparece en el texto.`);
    });
    const miss = LX.unmatched(readingText(ex) + '\n' + optionTexts(ex).join('\n'), ex.names, ex.glosses);
    if (miss.length) e.push('Palabras fuera de las listas: ' + miss.join(', '));
    return { errors: e, warnings: w };
  }

  /** ¿Puede mostrarse hoy a este estudiante? */
  function ready(ex, soft) {
    if (ex.diagnostico) return { ok: true, why: 'diagnóstico' };
    const cov = LX.coverage(readingText(ex), ex.names, ex.glosses, soft);
    if (cov.ratio < 0.95) return { ok: false, why: `Cobertura ${Math.round(cov.ratio * 100)} % (faltan: ${cov.unknown.slice(0, 6).join(', ')})`, cov };
    const bad = [];
    optionTexts(ex).forEach(o => { const u = LX.usable(o, ex.names, soft); if (!u.ok) bad.push(...u.bad); });
    (ex.targets || []).forEach(id => { if (!(soft ? ['ensenada', 'conocida', 'habilitada', 'dominada'] : ['habilitada', 'dominada']).includes(LX.state(id))) bad.push(id); });
    if (bad.length) return { ok: false, why: 'Opciones sin habilitar: ' + U.uniq(bad).slice(0, 6).join(', '), cov };
    return { ok: true, cov };
  }

  const results = {};
  function checkAll() {
    for (const ex of TOMDATA.saber.concat(TOMDATA.lecturas)) results[ex.id] = check(ex);
    return results;
  }
  const valid = ex => !(results[ex.id] && results[ex.id].errors.length);

  return { SPEC, PARTS, check, checkAll, ready, valid, results, readingText, optionTexts, count };
})();
